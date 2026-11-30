import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/agencyData';
import { ROUTE_BY_ID } from '../data/seoRoutes';
import { getRouteHref, type PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { ClosingCtaBand } from './ClosingCtaBand';
import { MagneticButton } from './MagneticButton';
import { ServiceIcon } from './ServicesSection';

interface ServiceDetailSectionProps {
  routeId: PageId;
  onNavigate: (page: PageId, topic?: string) => void;
}

export function ServiceDetailSection({ routeId, onNavigate }: ServiceDetailSectionProps) {
  const service = SERVICES.find((s) => s.routeId === routeId) ?? SERVICES[0];

  const relatedLinks = service.relatedServices
    .map((id) => ROUTE_BY_ID[id])
    .filter(Boolean);

  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage={service.routeId} onNavigate={(p) => onNavigate(p)} />

        {/* Service Hero Header */}
        <div className="stagger-item pb-12 border-b border-[#DCE2EC] dark:border-[#242D3F] grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg border border-[#DCE2EC] dark:border-[#242D3F] bg-[#F5F7FA] dark:bg-[#141A29] flex items-center justify-center">
                <ServiceIcon name={service.iconName} />
              </div>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1]">
                {service.index} · {service.title}
              </span>
            </div>

            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
            >
              {service.headline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#2D3542] dark:text-[#E2E8F0] leading-[1.7] max-w-[60ch]">
              {service.longDescription}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <MagneticButton
              onClick={() => onNavigate('contact', service.title)}
              variant="primary"
              size="md"
            >
              Start a {service.title} Project
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </MagneticButton>
            <a
              href={getRouteHref('portfolio')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('portfolio');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#60A5FA] hover:underline py-2"
            >
              Explore Our Work &amp; Templates
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        {/* Core Capabilities Grid */}
        <div data-reveal="" className="mt-14">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
            What We Deliver
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white mb-8">
            Core {service.title} Capabilities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/88 dark:bg-[#090D15]/84 p-7"
              >
                <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#090B10] dark:text-white">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Outcomes & Ideal Fit */}
        <div
          data-reveal=""
          className="mt-14 pt-12 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-7 rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 p-7">
            <h2 className="font-display text-xl font-bold text-[#090B10] dark:text-white mb-5">
              Business Outcomes
            </h2>
            <ul className="space-y-3">
              {service.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#2D3542] dark:text-[#CBD5E1] leading-relaxed"
                >
                  <Check
                    className="w-4 h-4 text-[#0958D9] dark:text-[#38BDF8] shrink-0 mt-1"
                    strokeWidth={2}
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 p-7 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#090B10] dark:text-white mb-4">
                Designed For
              </h2>
              <ul className="space-y-2.5">
                {service.idealFor.map((audience) => (
                  <li
                    key={audience}
                    className="text-sm text-[#3F4856] dark:text-[#CBD5E1] border-b border-[#DCE2EC]/60 dark:border-[#1E2638]/70 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    {audience}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3F4856] dark:text-[#94A3B8] mb-3">
                Related Solutions
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {relatedLinks.map((rel) => (
                  <a
                    key={rel.id}
                    href={getRouteHref(rel.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(rel.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0958D9] dark:text-[#60A5FA] hover:underline"
                  >
                    <span>{rel.breadcrumbLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Process Alignment */}
        <div
          data-reveal=""
          className="mt-14 pt-12 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#090B10] dark:text-white mb-6">
            How We Deliver Your Project
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/82 dark:bg-[#090D15]/78 p-5"
              >
                <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums">
                  {stage.step}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#090B10] dark:text-white">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ClosingCtaBand onNavigate={onNavigate} topic={service.title} />
      </div>
    </section>
  );
}
