import { useRef } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  BRAND_IDENTITY,
  GALLERY_TEMPLATES,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICES,
  WHY_CHOOSE_GVX,
} from '../data/agencyData';
import { getRouteHref, type PageId } from '../types/navigation';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/cardTilt';
import { ClosingCtaBand } from './ClosingCtaBand';
import { MagneticButton } from './MagneticButton';
import { ShowcaseIconPanel } from './ShowcaseIconPanel';

interface HeroSectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const belowFoldRef = useRef<HTMLDivElement | null>(null);
  const featuredTemplates = GALLERY_TEMPLATES.slice(0, 2);

  const scrollToCapabilities = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    belowFoldRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section ref={heroRef} className="relative bg-transparent overflow-x-clip">
      {/* Above-the-fold Split Hero: Copy Left, Open Interactive 3D Tech Stack Orb Right */}
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-20 lg:pb-12 lg:min-h-[calc(100svh-2rem)] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative z-10">
            <p
              className="stagger-item font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#3F4856] dark:text-[#94A3B8] mb-5"
              style={{ animationDelay: '30ms' }}
            >
              {BRAND_IDENTITY.name} · {BRAND_IDENTITY.tagline}
            </p>

            <h1
              className="stagger-item font-display font-bold tracking-[-0.045em] text-[#090B10] dark:text-white leading-[0.98]"
              style={{
                fontSize: 'clamp(2.55rem, 4.9vw, 4.45rem)',
                textWrap: 'balance',
                animationDelay: '80ms',
              }}
            >
              Your Business.{' '}
              <span className="gvx-gradient-text italic font-semibold tracking-[-0.035em] pr-1">
                Reimagined
              </span>{' '}
              for the Digital World.
            </h1>

            <p
              className="stagger-item mt-7 text-base sm:text-lg text-[#2D3542] dark:text-[#CBD5E1] leading-[1.65] max-w-[48ch]"
              style={{ animationDelay: '130ms' }}
            >
              We design powerful websites, intelligent web applications and digital solutions that
              help businesses operate smarter, connect better and grow faster.
            </p>

            <div
              className="stagger-item mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '180ms' }}
            >
              <MagneticButton onClick={() => onNavigate('services')} variant="primary" size="md">
                Explore Our Solutions
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </MagneticButton>
              <MagneticButton onClick={() => onNavigate('contact')} variant="secondary" size="md">
                Let’s Build Together
              </MagneticButton>
            </div>

            <div
              className="stagger-item mt-10 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DCE2EC]/60 dark:border-[#1E2638]/70"
              style={{ animationDelay: '220ms' }}
            >
              <p className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                {BRAND_IDENTITY.message}
              </p>
              <button
                type="button"
                onClick={scrollToCapabilities}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 py-1 text-xs font-medium text-[#0958D9] dark:text-[#A78BFA] hover:text-[#1677FF] dark:hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Open right stage framing the interactive 3D Tech Stack Orb */}
          <div className="lg:col-span-6 hidden lg:block min-h-[460px]" aria-hidden="true" />
        </div>
      </div>

      {/* Below-the-fold Global Capabilities, Why GVX, Process, Industries & Conversion */}
      <div ref={belowFoldRef} className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10 pb-24">
        {/* Our Services Index */}
        <div
          data-reveal=""
          className="pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
                Our Services
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Technology That Moves Your Business Forward.
              </h2>
            </div>
            <a
              href={getRouteHref('services')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#38BDF8] hover:text-[#1677FF] dark:hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
            >
              View All Services
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <a
                key={service.id}
                href={getRouteHref(service.routeId)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(service.routeId);
                }}
                onMouseMove={handleCardPointerMove}
                onMouseLeave={handleCardPointerLeave}
                style={{ transitionDelay: `${idx * 45}ms` }}
                className="spotlight-card group text-left rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 hover:border-[#1677FF]/55 dark:hover:border-[#A78BFA]/60 p-7 flex flex-col justify-between transition-[border-color,transform,box-shadow,background-color] duration-200 ease-out hover:shadow-[0_14px_36px_rgba(16,17,20,0.06)] dark:hover:shadow-[0_18px_44px_rgba(0,0,0,0.62)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#A78BFA] transition-colors duration-150">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <span className="mt-6 pt-4 border-t border-[#DCE2EC]/80 dark:border-[#1E2638] inline-flex items-center justify-between text-xs font-medium text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#38BDF8] transition-colors">
                  <span>Explore {service.title}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Why Choose GVX TECH */}
        <div
          data-reveal=""
          className="mt-20 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
                Why Choose GVX TECH
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {WHY_CHOOSE_GVX.heading}
              </h2>
            </div>
            <a
              href={getRouteHref('about')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#38BDF8] hover:text-[#1677FF] transition-colors whitespace-nowrap shrink-0"
            >
              About Our Partner Approach
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_GVX.items.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/84 dark:bg-[#090D15]/80 p-6 flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  <Check
                    className="w-4 h-4 text-[#0958D9] dark:text-[#38BDF8] shrink-0 mt-1"
                    strokeWidth={2}
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#090B10] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Process */}
        <div
          data-reveal=""
          className="mt-20 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="mb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
              Our Process
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              From Concept to Launch &amp; Continuous Growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/84 dark:bg-[#090D15]/80 p-5 flex flex-col justify-between"
              >
                <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums">
                  {stage.step}
                </span>
                <div className="mt-4">
                  <h3 className="font-display text-lg font-semibold text-[#090B10] dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {stage.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industries We Serve */}
        <div
          data-reveal=""
          className="mt-20 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
                Industries We Serve
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Technology Built Around Your Business.
              </h2>
            </div>
            <a
              href={getRouteHref('industries')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('industries');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#38BDF8] hover:text-[#1677FF] dark:hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
            >
              Explore All Industries
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((industry) => (
              <a
                key={industry.id}
                href={getRouteHref(industry.routeId)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(industry.routeId);
                }}
                onMouseMove={handleCardPointerMove}
                onMouseLeave={handleCardPointerLeave}
                className="spotlight-card group text-left rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 hover:border-[#1677FF]/55 dark:hover:border-[#A78BFA]/60 p-6 flex flex-col justify-between transition-[border-color,transform,box-shadow] duration-200"
              >
                <div>
                  <p className="text-xs font-medium text-[#0958D9] dark:text-[#60A5FA]">
                    {industry.capability}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#A78BFA] transition-colors">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {industry.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#38BDF8]">
                  <span>View Industry Solutions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Curated Featured Works Proof */}
        <div
          data-reveal=""
          className="mt-20 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
                Our Work · Digital Portfolio
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white">
                Crafted for Businesses Ready to Scale
              </h2>
            </div>
            <a
              href={getRouteHref('portfolio')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('portfolio');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0958D9] dark:text-[#38BDF8] hover:text-[#1677FF] dark:hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Full Portfolio
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredTemplates.map((template) => (
              <a
                key={template.id}
                href={getRouteHref('portfolio')}
                data-cursor="view"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('portfolio');
                }}
                onMouseMove={handleCardPointerMove}
                onMouseLeave={handleCardPointerLeave}
                className="spotlight-card group text-left rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 hover:border-[#1677FF]/55 dark:hover:border-[#A78BFA]/60 overflow-hidden transition-[border-color,transform,box-shadow,background-color] duration-200 ease-out hover:shadow-[0_16px_40px_rgba(16,17,20,0.06)] dark:hover:shadow-[0_18px_44px_rgba(0,0,0,0.62)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DCE2EC] dark:border-[#1E2638]">
                  <ShowcaseIconPanel id={template.id} />
                </div>
                <div className="p-6 sm:p-7 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1]">
                      <span className="font-mono text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                        {template.index}
                      </span>{' '}
                      · {template.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#A78BFA] transition-colors">
                      {template.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs font-medium text-[#090B10] dark:text-[#E2E8F0]">
                      {template.layoutStyle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#3F4856] dark:text-[#CBD5E1] group-hover:text-[#0958D9] dark:group-hover:text-[#38BDF8] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        <ClosingCtaBand onNavigate={onNavigate} />
      </div>
    </section>
  );
}
