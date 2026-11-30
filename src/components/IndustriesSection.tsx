import { type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../data/agencyData';
import { getRouteHref, type PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { CardCarousel3D } from './CardCarousel3D';
import { ClosingCtaBand } from './ClosingCtaBand';
import { ShowcaseIconPanel } from './ShowcaseIconPanel';

interface IndustriesSectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
}

function updateSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function IndustriesSection({ onNavigate }: IndustriesSectionProps) {
  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage="industries" onNavigate={(p) => onNavigate(p)} />

        <div className="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-10 border-b border-[#DCE2EC] dark:border-[#242D3F]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1] mb-4">
              Industries We Serve · 6 Sectors
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.02]"
              style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4.1rem)', textWrap: 'balance' }}
            >
              Technology Built Around{' '}
              <span className="gvx-gradient-text">Your Business.</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#2D3542] dark:text-[#E2E8F0] max-w-[44ch] leading-relaxed">
            Tailored websites, web applications, and business software adapted to the workflows,
            bookings, and customer journeys of your industry.
          </p>
        </div>

        <CardCarousel3D
          items={INDUSTRIES}
          getKey={(industry) => industry.id}
          ariaLabel="GVX TECH Industry Solutions Carousel"
          stageHeightClass="min-h-[450px] sm:min-h-[510px]"
          cardWidthClass="w-[min(78vw,308px)]"
          cardBaseWidthPx={308}
          renderCard={(industry, { isActive }) => (
            <article
              onMouseMove={updateSpotlight}
              className={`min-h-[436px] spotlight-card group flex flex-col rounded-2xl border bg-white/94 dark:bg-[#090D16]/92 overflow-hidden transition-[border-color,box-shadow,background-color] duration-300 ${
                isActive
                  ? 'border-[#168BFF]/60 dark:border-[#168BFF]/65 shadow-[0_24px_56px_rgba(22,139,255,0.14),0_8px_24px_rgba(124,58,237,0.1)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.72),0_0_26px_rgba(22,139,255,0.14)]'
                  : 'border-[#DCE2EC] dark:border-white/12 shadow-[0_10px_28px_rgba(16,17,20,0.05)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#DCE2EC] dark:border-white/10">
                <ShowcaseIconPanel id={industry.id} />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0958D9] dark:text-[#60A5FA] mb-2">
                    {industry.capability}
                  </p>
                  <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#090B10] dark:text-white">
                    {industry.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE2EC] dark:border-[#242D3F]">
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onNavigate(industry.routeId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#090B10] dark:text-white hover:text-[#0958D9] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Explore {industry.title}
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          )}
        />

        {/* Complete Crawlable Industry Solutions Grid */}
        <div
          data-reveal=""
          className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
            Sector Playbooks
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white mb-8">
            Browse Solutions by Industry
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                onMouseMove={updateSpotlight}
                className="spotlight-card rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0958D9] dark:text-[#60A5FA]">
                    {industry.capability}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#090B10] dark:text-white">
                    {industry.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {industry.longSummary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE2EC]/80 dark:border-[#1E2638] flex items-center justify-between gap-4">
                  <a
                    href={getRouteHref(industry.routeId)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(industry.routeId);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0958D9] dark:text-[#60A5FA] hover:underline"
                  >
                    View Sector Page
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', `Industry Solution: ${industry.title}`)}
                    className="text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#090B10] dark:hover:text-white cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ClosingCtaBand onNavigate={onNavigate} topic="Industry Software Consultation" />
      </div>
    </section>
  );
}
