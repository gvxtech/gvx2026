import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  getRouteHref,
  resolveRouteFromLocation,
  type PageId,
} from './types/navigation';
import type { ThemeMode } from './webgl/reactiveOrbScene';
import { ReactiveOrbBackground } from './components/ReactiveOrbBackground';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';
import { FloatingContactActions } from './components/FloatingContactActions';
import { syncPageSeo } from './utils/seo';

const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const ServiceDetailSection = lazy(() =>
  import('./components/ServiceDetailSection').then((m) => ({ default: m.ServiceDetailSection }))
);
const IndustriesSection = lazy(() =>
  import('./components/IndustriesSection').then((m) => ({ default: m.IndustriesSection }))
);
const IndustryDetailSection = lazy(() =>
  import('./components/IndustryDetailSection').then((m) => ({ default: m.IndustryDetailSection }))
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);

const SERVICE_DETAIL_PAGES = new Set<PageId>([
  'website-development',
  'web-app-development',
  'mobile-app-development',
  'digital-marketing',
  'business-automation',
  'custom-software',
]);

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('gvx-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage access issues
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(resolveRouteFromLocation);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [isLeaving, setIsLeaving] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);
  const [prefillSubject, setPrefillSubject] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollBarRef = useRef<HTMLDivElement | null>(null);
  const activePageRef = useRef<PageId>(activePage);
  activePageRef.current = activePage;

  useEffect(() => {
    let cachedDocHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

    const updateScrollProgress = () => {
      if (!scrollBarRef.current) return;
      const progress = Math.min(Math.max(window.scrollY / cachedDocHeight, 0), 1);
      scrollBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const updateBounds = () => {
      cachedDocHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      updateScrollProgress();
    };

    const resizeObs =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateBounds) : null;
    resizeObs?.observe(document.documentElement);

    updateBounds();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateBounds, { passive: true });
    return () => {
      resizeObs?.disconnect();
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateBounds);
    };
  }, [activePage, transitionKey]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      targets.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activePage, transitionKey]);

  useEffect(() => {
    const isFineDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFineDesktop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => 1 - Math.pow(1 - t, 3.6),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return;
    }

    let cancelled = false;
    const prefetchRoutes = () => {
      if (cancelled) return;
      void import('./components/ServicesSection');
      void import('./components/IndustriesSection');
      void import('./components/GallerySection');
      void import('./components/AboutSection');
      void import('./components/PricingSection');
      void import('./components/ContactSection');
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetchRoutes, { timeout: 1800 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const timerId = window.setTimeout(prefetchRoutes, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  const handleThemeChange = useCallback((nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    try {
      window.localStorage.setItem('gvx-theme', nextTheme);
    } catch {
      // ignore storage access issues
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    syncPageSeo(activePage);
  }, [activePage]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (e: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem('gvx-theme');
        if (saved === 'dark' || saved === 'light') return;
      } catch {
        // ignore storage access issues
      }
      setTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const scrollToTopImmediate = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateTo = useCallback(
    (nextPage: PageId, topic?: string) => {
      if (topic) {
        setPrefillSubject(topic);
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (nextPage === activePageRef.current) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, prefersReduced ? { immediate: true } : { duration: 0.7 });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        }
        return;
      }

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      const nextUrl = getRouteHref(nextPage);
      if (prefersReduced) {
        setActivePage(nextPage);
        setTransitionKey((k) => k + 1);
        window.history.pushState({ page: nextPage }, '', nextUrl);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setIsLeaving(true);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setActivePage(nextPage);
        setTransitionKey((k) => k + 1);
        setIsLeaving(false);
        window.history.pushState({ page: nextPage }, '', nextUrl);
        scrollToTopImmediate();
      }, 170);
    },
    [scrollToTopImmediate]
  );

  useEffect(() => {
    const syncFromLocation = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsLeaving(false);

      const target = resolveRouteFromLocation();
      if (target !== activePageRef.current) {
        setActivePage(target);
        setTransitionKey((k) => k + 1);
        scrollToTopImmediate();
      }
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [scrollToTopImmediate]);

  const isServiceDetail = SERVICE_DETAIL_PAGES.has(activePage);
  const isIndustryDetail = activePage.startsWith('industries-');

  return (
    <div className="relative min-h-dvh flex flex-col bg-white dark:bg-[#05070B] text-[#101114] dark:text-[#F4F6FA] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1677FF] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ReactiveOrbBackground
        theme={theme}
        isHeroView={activePage === 'home'}
        transitionKey={transitionKey}
      />
      <CustomCursor />

      <div
        ref={scrollBarRef}
        className="fixed top-0 left-0 right-0 z-[55] h-[2px] bg-gradient-to-r from-[#014FA1] via-[#7C3AED] to-[#06ABF9] origin-left scale-x-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className={`fixed top-0 left-0 right-0 z-[60] h-[2px] bg-gradient-to-r from-[#041436] via-[#1677FF] to-[#7C3AED] origin-left transition-transform duration-200 ease-out pointer-events-none ${
          isLeaving ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        }`}
        aria-hidden="true"
      />

      <Header
        activePage={activePage}
        theme={theme}
        onThemeChange={handleThemeChange}
        onNavigate={(page) => navigateTo(page)}
      />

      <main
        id="main-content"
        key={transitionKey}
        className={`relative z-20 flex-1 transition-[opacity,transform] duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLeaving ? 'opacity-0 -translate-y-1.5' : 'page-enter opacity-100 translate-y-0'
        }`}
      >
        {activePage === 'home' && (
          <HeroSection onNavigate={(page, topic) => navigateTo(page, topic)} />
        )}
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          {activePage === 'services' && (
            <ServicesSection onNavigate={(page, topic) => navigateTo(page, topic)} />
          )}
          {isServiceDetail && (
            <ServiceDetailSection
              routeId={activePage}
              onNavigate={(page, topic) => navigateTo(page, topic)}
            />
          )}
          {activePage === 'industries' && (
            <IndustriesSection onNavigate={(page, topic) => navigateTo(page, topic)} />
          )}
          {isIndustryDetail && (
            <IndustryDetailSection
              routeId={activePage}
              onNavigate={(page, topic) => navigateTo(page, topic)}
            />
          )}
          {activePage === 'portfolio' && (
            <GallerySection onNavigate={(page, topic) => navigateTo(page, topic)} />
          )}
          {activePage === 'about' && (
            <AboutSection onNavigate={(page, topic) => navigateTo(page, topic)} />
          )}
          {activePage === 'pricing' && (
            <PricingSection onNavigate={(page, topic) => navigateTo(page, topic)} />
          )}
          {activePage === 'contact' && (
            <ContactSection
              prefillSubject={prefillSubject}
              onClearPrefill={() => setPrefillSubject(null)}
              onNavigate={(page) => navigateTo(page)}
            />
          )}
        </Suspense>
      </main>

      <Footer onNavigate={(page) => navigateTo(page)} />
      <FloatingContactActions />
    </div>
  );
}
