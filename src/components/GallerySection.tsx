import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { GALLERY_TEMPLATES, type WebsiteTemplateItem } from '../data/agencyData';
import type { PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { CardCarousel3D } from './CardCarousel3D';
import { ClosingCtaBand } from './ClosingCtaBand';
import { MagneticButton } from './MagneticButton';
import { ShowcaseIconPanel } from './ShowcaseIconPanel';

interface GallerySectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
}

function updateSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

interface LazyTemplateImageProps {
  src: string;
  alt: string;
  shouldLoad: boolean;
  isActive: boolean;
  onError: () => void;
}

function LazyTemplateImage({
  src,
  alt,
  shouldLoad,
  isActive,
  onError,
}: LazyTemplateImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!shouldLoad || inViewport) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInViewport(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '160px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inViewport, shouldLoad]);

  const canRenderImg = shouldLoad && inViewport;

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#EEF2F7] via-[#E4EAF3] to-[#DCE4F0] dark:from-[#0E1422] dark:via-[#11192B] dark:to-[#0A0F1B]"
        />
      )}
      {canRenderImg && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          fetchPriority={isActive ? 'high' : 'low'}
          draggable={false}
          onLoad={() => setIsLoaded(true)}
          onError={onError}
          className={`w-full h-full object-cover object-top transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.04] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

function AgencyMiniWebPreview({ isModal = false }: { isModal?: boolean }) {
  return (
    <div className="relative w-full h-full bg-[#070B14] p-3.5 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 w-52 h-52 rounded-full bg-radial from-[#168BFF]/35 via-[#7C3AED]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-4 w-44 h-44 rounded-full bg-radial from-[#7C3AED]/25 to-transparent"
      />

      <div className="relative flex-1 rounded-lg border border-white/12 bg-[#0B101D]/95 p-3 sm:p-4 flex flex-col justify-between overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-xs bg-gradient-to-br from-[#168BFF] to-[#7C3AED]" />
            <span className="font-display text-[10px] font-bold tracking-tight text-white">
              ORBIT STUDIO
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-[8px] font-medium text-slate-400">
            <span>Work</span>
            <span>Systems</span>
            <span className="px-1.5 py-0.5 rounded bg-[#168BFF]/20 text-[#60A5FA] border border-[#168BFF]/30">
              Start
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2.5 items-center my-auto py-2">
          <div className="col-span-7 space-y-1.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#60A5FA]">
              Digital Product Agency
            </p>
            <p
              className={`font-display font-bold tracking-tight text-white leading-[1.08] ${
                isModal ? 'text-base sm:text-lg' : 'text-[13px]'
              }`}
            >
              Spatial Systems for Modern Brands.
            </p>
            <div className="flex items-center gap-1.5 pt-1">
              <span className="inline-block px-2 py-0.5 rounded bg-gradient-to-r from-[#168BFF] to-[#7C3AED] text-[8px] font-semibold text-white">
                Case Studies
              </span>
              <span className="inline-block px-2 py-0.5 rounded border border-white/15 text-[8px] text-slate-300">
                Capabilities
              </span>
            </div>
          </div>

          <div className="col-span-5 h-20 rounded-md border border-white/12 bg-gradient-to-br from-[#168BFF]/20 via-[#7C3AED]/15 to-[#0E1629] p-2 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="w-4 h-1 rounded-full bg-[#38BDF8]/70" />
              <span className="font-mono text-[7px] text-[#A78BFA]">Edge</span>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-[#168BFF] to-[#A78BFA]" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-3/5 bg-[#38BDF8]/80" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-white/10">
          <div className="rounded border border-white/8 bg-white/[0.03] px-2 py-1">
            <p className="font-mono text-[9px] font-semibold text-white">Fast UI</p>
            <p className="text-[7px] text-slate-400">Speed</p>
          </div>
          <div className="rounded border border-white/8 bg-white/[0.03] px-2 py-1">
            <p className="font-mono text-[9px] font-semibold text-[#60A5FA]">GSAP 3D</p>
            <p className="text-[7px] text-slate-400">Motion</p>
          </div>
          <div className="rounded border border-white/8 bg-white/[0.03] px-2 py-1">
            <p className="font-mono text-[9px] font-semibold text-[#C084FC]">Dual</p>
            <p className="text-[7px] text-slate-400">Themes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GallerySection({ onNavigate }: GallerySectionProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<WebsiteTemplateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    const total = GALLERY_TEMPLATES.length;
    [0, 1, 2, total - 2, total - 1].forEach((idx) => {
      const tpl = GALLERY_TEMPLATES[idx];
      if (tpl) initial[tpl.id] = true;
    });
    return initial;
  });

  const unlockAroundIndex = useMemo(
    () => (centerIdx: number) => {
      const total = GALLERY_TEMPLATES.length;
      setUnlockedIds((prev) => {
        let changed = false;
        const next = { ...prev };
        for (let offset = -2; offset <= 2; offset++) {
          const idx = ((centerIdx + offset) % total + total) % total;
          const id = GALLERY_TEMPLATES[idx]?.id;
          if (id && !next[id]) {
            next[id] = true;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    },
    []
  );

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTemplate(null);
      }
    };
    if (selectedTemplate) {
      lastFocusedRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
      });
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      if (selectedTemplate) {
        lastFocusedRef.current?.focus({ preventScroll: true });
      }
    };
  }, [selectedTemplate]);

  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage="portfolio" onNavigate={(p) => onNavigate(p)} />

        <div className="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-10 border-b border-[#DCE2EC] dark:border-[#242D3F]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1] mb-4">
              Portfolio · 10 Digital Systems
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.02]"
              style={{ fontSize: 'clamp(2.35rem, 5vw, 4.25rem)', textWrap: 'balance' }}
            >
              Our Digital <span className="gvx-gradient-text">Portfolio</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#2D3542] dark:text-[#E2E8F0] max-w-[46ch] leading-relaxed">
            Explore modern websites, custom web applications, automation hubs, and digital business
            systems crafted for businesses worldwide.
          </p>
        </div>

        <CardCarousel3D
          items={GALLERY_TEMPLATES}
          getKey={(template) => template.id}
          ariaLabel="GVX TECH Portfolio & Website Systems 3D Carousel"
          stageHeightClass="min-h-[480px] sm:min-h-[550px]"
          cardWidthClass="w-[min(78vw,328px)]"
          cardBaseWidthPx={328}
          onActiveChange={unlockAroundIndex}
          renderCard={(template, { isActive }) => {
            const hasImage = Boolean(template.image) && !failedImages[template.id];
            const shouldLoad = Boolean(unlockedIds[template.id]) || isActive;
            return (
              <article
                data-cursor={isActive ? 'view' : undefined}
                onClick={() => setSelectedTemplate(template)}
                onMouseMove={updateSpotlight}
                className={`min-h-[476px] spotlight-card group flex flex-col rounded-2xl border bg-white/94 dark:bg-[#090D16]/92 overflow-hidden transition-[border-color,box-shadow,background-color] duration-300 cursor-pointer ${
                  isActive
                    ? 'border-[#168BFF]/60 dark:border-[#168BFF]/65 shadow-[0_24px_58px_rgba(22,139,255,0.15),0_8px_24px_rgba(124,58,237,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.74),0_0_28px_rgba(22,139,255,0.15)]'
                    : 'border-[#DCE2EC] dark:border-white/12 shadow-[0_12px_30px_rgba(16,17,20,0.05)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FA] dark:bg-[#0C1220] border-b border-[#DCE2EC] dark:border-white/10">
                  {hasImage && template.image ? (
                    <LazyTemplateImage
                      src={template.image}
                      alt={template.alt}
                      shouldLoad={shouldLoad}
                      isActive={isActive}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [template.id]: true }))
                      }
                    />
                  ) : template.id === 'tpl-creative-agency' && !failedImages[template.id] ? (
                    <AgencyMiniWebPreview />
                  ) : (
                    <ShowcaseIconPanel id={template.id} />
                  )}
                </div>

                <div className="p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1]">
                      <span className="font-mono text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                        {template.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{template.category}</span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#60A5FA] transition-colors leading-snug">
                      {template.title}
                    </h2>

                    <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#DCE2EC] dark:border-[#242D3F]">
                    <p className="font-mono text-xs font-medium text-[#090B10] dark:text-[#E2E8F0] mb-4 truncate">
                      {template.layoutStyle}
                    </p>
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTemplate(template);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#60A5FA] hover:text-[#168BFF] dark:hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-sm"
                    >
                      Inspect System
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </article>
            );
          }}
        />

        <ClosingCtaBand onNavigate={onNavigate} topic="Portfolio System Enquiry" />
      </div>

      {/* Template / Portfolio Architecture Inspection Modal */}
      {selectedTemplate && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B10]/60 dark:bg-black/80 p-3 sm:p-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          onClick={() => setSelectedTemplate(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-preview-title"
        >
          <div
            data-lenis-prevent
            className="page-enter relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl border border-[#DCE2EC] dark:border-[#242D3F] bg-white dark:bg-[#0B0E16] shadow-[0_24px_64px_rgba(16,17,20,0.16)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#DCE2EC] dark:border-[#242D3F] bg-white/97 dark:bg-[#0B0E16]/97 px-4 sm:px-6 py-3.5 sm:py-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#3F4856] dark:text-[#CBD5E1] min-w-0">
                <span className="font-mono font-semibold text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                  {selectedTemplate.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#090B10] dark:text-white">
                  {selectedTemplate.category}
                </span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">{selectedTemplate.layoutStyle}</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedTemplate(null)}
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 shrink-0 rounded-lg border border-[#DCE2EC] dark:border-[#242D3F] bg-white dark:bg-[#141A29] text-[#090B10] dark:text-white hover:bg-[#F5F7FA] dark:hover:bg-[#1B2235] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                aria-label="Close system preview"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h2
                  id="template-preview-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
                >
                  {selectedTemplate.title}
                </h2>
                <p className="mt-3 text-base text-[#2D3542] dark:text-[#E2E8F0] leading-relaxed">
                  {selectedTemplate.description}
                </p>
              </div>

              <div className="group aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE2EC] dark:border-[#242D3F] bg-[#F5F7FA] dark:bg-[#0C1220]">
                {selectedTemplate.image && !failedImages[selectedTemplate.id] ? (
                  <img
                    src={selectedTemplate.image}
                    alt={selectedTemplate.alt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                ) : selectedTemplate.id === 'tpl-creative-agency' &&
                  !failedImages[selectedTemplate.id] ? (
                  <AgencyMiniWebPreview isModal />
                ) : (
                  <ShowcaseIconPanel id={selectedTemplate.id} size="modal" />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#DCE2EC] dark:border-[#242D3F] py-6">
                {selectedTemplate.highlights.map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-2xl font-bold text-[#090B10] dark:text-white tabular-nums">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[#3F4856] dark:text-[#CBD5E1]">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#090B10] dark:text-white mb-2">
                    Architectural Focus
                  </h3>
                  <p className="text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {selectedTemplate.architectureNote}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#090B10] dark:text-white mb-3">
                    Included Modules
                  </h3>
                  <ul className="space-y-2">
                    {selectedTemplate.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#0958D9] dark:text-[#60A5FA] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#DCE2EC] dark:border-[#242D3F]">
                <p className="text-xs text-[#3F4856] dark:text-[#CBD5E1]">
                  Stack:{' '}
                  <span className="font-medium text-[#090B10] dark:text-white">
                    {selectedTemplate.stack.join(' · ')}
                  </span>
                </p>
                <MagneticButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    const title = selectedTemplate.title;
                    setSelectedTemplate(null);
                    onNavigate('contact', `Portfolio System: ${title}`);
                  }}
                >
                  Request Similar Build
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
