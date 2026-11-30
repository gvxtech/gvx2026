import { type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Cpu, Globe, Layers, Smartphone, TrendingUp, Workflow } from 'lucide-react';
import { PROCESS_STEPS, SERVICES, type ServiceItem } from '../data/agencyData';
import { ROUTE_BY_ID } from '../data/seoRoutes';
import { getRouteHref, type PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { CardCarousel3D } from './CardCarousel3D';
import { ClosingCtaBand } from './ClosingCtaBand';
import { FaqAccordionSection } from './FaqAccordionSection';

interface ServicesSectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
}

export function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'globe':
      return <Globe className="w-5 h-5 text-[#0958D9] dark:text-[#38BDF8]" strokeWidth={1.5} />;
    case 'layers':
      return <Layers className="w-5 h-5 text-[#5B21B6] dark:text-[#A78BFA]" strokeWidth={1.5} />;
    case 'smartphone':
      return (
        <Smartphone className="w-5 h-5 text-[#0A2463] dark:text-[#60A5FA]" strokeWidth={1.5} />
      );
    case 'trending':
      return (
        <TrendingUp className="w-5 h-5 text-[#6D28D9] dark:text-[#C084FC]" strokeWidth={1.5} />
      );
    case 'workflow':
      return <Workflow className="w-5 h-5 text-[#014FA1] dark:text-[#93C5FD]" strokeWidth={1.5} />;
    case 'cpu':
      return <Cpu className="w-5 h-5 text-[#0958D9] dark:text-[#38BDF8]" strokeWidth={1.5} />;
  }
}

function updateSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage="services" onNavigate={(p) => onNavigate(p)} />

        <div className="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-10 border-b border-[#DCE2EC] dark:border-[#242D3F]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1] mb-4">
              Our Services · Global Capabilities
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.02]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', textWrap: 'balance' }}
            >
              Digital Solutions Built for <span className="gvx-gradient-text">Growth.</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#2D3542] dark:text-[#E2E8F0] max-w-[44ch] leading-relaxed">
            From high-performing business websites and custom web applications to mobile apps,
            SEO, business automation, and tailored business software.
          </p>
        </div>

        <CardCarousel3D
          items={SERVICES}
          getKey={(service) => service.id}
          ariaLabel="GVX TECH Capabilities Carousel"
          stageHeightClass="min-h-[380px] sm:min-h-[410px]"
          cardWidthClass="w-[min(74vw,315px)]"
          cardBaseWidthPx={315}
          renderCard={(service, { isActive }) => (
            <button
              type="button"
              tabIndex={isActive ? 0 : -1}
              onClick={() => onNavigate(service.routeId)}
              onMouseMove={updateSpotlight}
              className={`w-full min-h-[312px] spotlight-card group text-left rounded-2xl border bg-white/94 dark:bg-[#090D16]/92 p-7 sm:p-8 transition-[border-color,box-shadow,background-color] duration-300 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] ${
                isActive
                  ? 'border-[#168BFF]/60 dark:border-[#168BFF]/65 shadow-[0_24px_56px_rgba(22,139,255,0.14),0_8px_24px_rgba(124,58,237,0.1)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.72),0_0_26px_rgba(22,139,255,0.14)]'
                  : 'border-[#DCE2EC] dark:border-white/12 shadow-[0_10px_28px_rgba(16,17,20,0.05)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-7">
                  <div className="w-10 h-10 rounded-lg border border-[#DCE2EC] dark:border-[#242D3F] bg-[#F5F7FA] dark:bg-[#141A29] group-hover:bg-[#1677FF]/10 group-hover:border-[#1677FF]/35 flex items-center justify-center transition-colors duration-200">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1] tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#60A5FA] transition-colors duration-150">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#DCE2EC] dark:border-[#242D3F] flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1] truncate">
                  {service.deliverables}
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#3F4856] dark:text-[#CBD5E1] group-hover:text-[#0958D9] dark:group-hover:text-[#60A5FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                  strokeWidth={1.6}
                />
              </div>
            </button>
          )}
        />

        {/* Direct Service Pages Directory for Scannability & Internal SEO Linking */}
        <div
          data-reveal=""
          className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
                Service Specialisations
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white">
                Explore Dedicated Solutions
              </h2>
            </div>
            <a
              href={getRouteHref('pricing')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('pricing');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#38BDF8] hover:text-[#1677FF] transition-colors whitespace-nowrap shrink-0"
            >
              View Engagement &amp; Pricing Models
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                onMouseMove={updateSpotlight}
                className="spotlight-card rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <ServiceIcon name={service.iconName} />
                    <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#090B10] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {service.longDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE2EC]/80 dark:border-[#1E2638] flex items-center justify-between gap-4">
                  <a
                    href={getRouteHref(service.routeId)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.routeId);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0958D9] dark:text-[#60A5FA] hover:underline"
                  >
                    Service Details
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', service.title)}
                    className="text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#090B10] dark:hover:text-white cursor-pointer"
                  >
                    Request Scope
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Overview */}
        <div
          data-reveal=""
          className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
            Our Process
          </p>
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white mb-6">
            Five Structured Steps From Idea to Launch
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
                <p className="mt-1.5 text-xs sm:text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <FaqAccordionSection
          kicker="Services FAQ"
          heading="Questions About Our Digital Services"
          description="Answers covering custom engineering, delivery timelines, technical SEO, and post-launch technical support."
          faqs={ROUTE_BY_ID.services.faqs ?? []}
        />

        <ClosingCtaBand onNavigate={onNavigate} topic="Services Consultation" />
      </div>
    </section>
  );
}
