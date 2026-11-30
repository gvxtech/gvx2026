export type WebVitalRating = 'good' | 'needs-improvement' | 'poor';

export interface WebVitalMetric {
  name: 'FCP' | 'LCP';
  value: number;
  rating: WebVitalRating;
  elementLabel?: string;
}

export interface WebVitalsSnapshot {
  fcp: WebVitalMetric | null;
  lcp: WebVitalMetric | null;
  lcpFinalized: boolean;
}

type WebVitalsListener = (snapshot: WebVitalsSnapshot) => void;

let snapshot: WebVitalsSnapshot = {
  fcp: null,
  lcp: null,
  lcpFinalized: false,
};

const listeners = new Set<WebVitalsListener>();
let initialized = false;
let fcpLogged = false;
let lcpLogged = false;
let paintObserver: PerformanceObserver | null = null;
let lcpObserver: PerformanceObserver | null = null;

function rateFcp(ms: number): WebVitalRating {
  if (ms <= 1800) return 'good';
  if (ms <= 3000) return 'needs-improvement';
  return 'poor';
}

function rateLcp(ms: number): WebVitalRating {
  if (ms <= 2500) return 'good';
  if (ms <= 4000) return 'needs-improvement';
  return 'poor';
}

function describeElement(el: Element | null | undefined): string | undefined {
  if (!el) return undefined;
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  return `${tag}${id}`;
}

function notify() {
  const current: WebVitalsSnapshot = { ...snapshot };
  listeners.forEach((listener) => listener(current));
}

function finalizeLcp() {
  if (snapshot.lcpFinalized) return;
  snapshot = { ...snapshot, lcpFinalized: true };
  if (import.meta.env.DEV && snapshot.lcp && !lcpLogged) {
    lcpLogged = true;
    console.info(
      `[WebVitals] LCP: ${Math.round(snapshot.lcp.value)} ms (${snapshot.lcp.rating})${
        snapshot.lcp.elementLabel ? ` · <${snapshot.lcp.elementLabel}>` : ''
      }`
    );
  }
  notify();
}

export function initWebVitalsTracking(): () => void {
  if (typeof window === 'undefined' || typeof performance === 'undefined') {
    return () => {};
  }

  if (!initialized) {
    initialized = true;

    const existingFcp = performance.getEntriesByName('first-contentful-paint')[0];
    if (existingFcp) {
      const value = existingFcp.startTime;
      snapshot = {
        ...snapshot,
        fcp: {
          name: 'FCP',
          value,
          rating: rateFcp(value),
        },
      };
      if (import.meta.env.DEV && !fcpLogged) {
        fcpLogged = true;
        console.info(`[WebVitals] FCP: ${Math.round(value)} ms (${rateFcp(value)})`);
      }
      notify();
    }

    if (typeof PerformanceObserver !== 'undefined') {
      try {
        paintObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.name === 'first-contentful-paint') {
              const value = entry.startTime;
              const rating = rateFcp(value);
              snapshot = {
                ...snapshot,
                fcp: { name: 'FCP', value, rating },
              };
              if (import.meta.env.DEV && !fcpLogged) {
                fcpLogged = true;
                console.info(`[WebVitals] FCP: ${Math.round(value)} ms (${rating})`);
              }
              notify();
              paintObserver?.disconnect();
            }
          }
        });
        paintObserver.observe({ type: 'paint', buffered: true });
      } catch {
        // Ignore unsupported PerformanceObserver entry types
      }

      try {
        lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1] as
            | (PerformanceEntry & { element?: Element | null })
            | undefined;
          if (!last) return;
          const value = last.startTime;
          snapshot = {
            ...snapshot,
            lcp: {
              name: 'LCP',
              value,
              rating: rateLcp(value),
              elementLabel: describeElement(last.element),
            },
          };
          notify();
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

        const onHidden = () => {
          if (document.visibilityState === 'hidden') {
            finalizeLcp();
          }
        };
        document.addEventListener('visibilitychange', onHidden, { once: true });
        window.addEventListener('pagehide', finalizeLcp, { once: true });
      } catch {
        // Ignore unsupported LCP observer
      }
    }
  }

  return () => {
    if (listeners.size === 0) {
      paintObserver?.disconnect();
      lcpObserver?.disconnect();
      paintObserver = null;
      lcpObserver = null;
      initialized = false;
    }
  };
}

export function getWebVitalsSnapshot(): WebVitalsSnapshot {
  return snapshot;
}

export function subscribeWebVitals(listener: WebVitalsListener): () => void {
  const cleanup = initWebVitalsTracking();
  listeners.add(listener);
  listener({ ...snapshot });

  return () => {
    listeners.delete(listener);
    cleanup();
  };
}
