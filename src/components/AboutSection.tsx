import { type MouseEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ABOUT_CONTENT,
  ABOUT_PARTNERSHIP_CARDS,
  AGENCY_PILLARS,
  BRAND_IDENTITY,
  DIGITAL_FUTURE_CONTENT,
  LONG_TERM_PARTNER,
  PARTNERSHIP_ADVANTAGES,
  PROCESS_STEPS,
  WHY_CHOOSE_GVX,
} from '../data/agencyData';
import type { PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { CardCarousel3D } from './CardCarousel3D';
import { ClosingCtaBand } from './ClosingCtaBand';
import { MagneticButton } from './MagneticButton';

interface AboutSectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
}

function updateSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage="about" onNavigate={(p) => onNavigate(p)} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6 stagger-item">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1] mb-4">
              About {BRAND_IDENTITY.name} · {BRAND_IDENTITY.tagline}
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.35rem, 4.7vw, 3.95rem)', textWrap: 'balance' }}
            >
              {ABOUT_CONTENT.heading}
            </h1>

            <div className="mt-7 space-y-4 max-w-[54ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-base sm:text-lg font-medium text-[#090B10] dark:text-white leading-[1.65]'
                      : 'text-base text-[#3F4856] dark:text-[#CBD5E1] leading-[1.7]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton onClick={() => onNavigate('contact')} variant="primary" size="md">
                Work With Us
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </MagneticButton>
              <MagneticButton onClick={() => onNavigate('services')} variant="secondary" size="md">
                Explore Our Solutions
              </MagneticButton>
            </div>
          </div>

          {/* Right Architectural Pillars 3D Carousel */}
          <div className="lg:col-span-6">
            <CardCarousel3D
              items={AGENCY_PILLARS}
              getKey={(pillar) => pillar.label}
              ariaLabel="GVX TECH Architectural Pillars Carousel"
              stageHeightClass="min-h-[320px] sm:min-h-[340px]"
              cardWidthClass="w-[min(74vw,264px)]"
              cardBaseWidthPx={264}
              renderCard={(pillar, { isActive, index }) => (
                <article
                  onMouseMove={updateSpotlight}
                  className={`spotlight-card min-h-[256px] rounded-2xl border bg-white/94 dark:bg-[#090D16]/92 p-7 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow,background-color] duration-300 ${
                    isActive
                      ? 'border-[#168BFF]/60 dark:border-[#168BFF]/65 shadow-[0_24px_56px_rgba(22,139,255,0.14),0_8px_24px_rgba(124,58,237,0.1)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.72),0_0_26px_rgba(22,139,255,0.14)]'
                      : 'border-[#DCE2EC] dark:border-white/12 shadow-[0_10px_28px_rgba(16,17,20,0.05)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3F4856] dark:text-[#CBD5E1]">
                      Core Pillar
                    </span>
                  </div>

                  <div className="mt-6">
                    <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#090B10] dark:text-white">
                      {pillar.label}
                    </h2>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </article>
              )}
            />
          </div>
        </div>

        {/* Long-Term Technology Partner & Why Choose GVX TECH 3D Carousel */}
        <div
          data-reveal=""
          className="mt-20 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
                {LONG_TERM_PARTNER.title} · Why Choose GVX TECH
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {WHY_CHOOSE_GVX.heading}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#3F4856] dark:text-[#CBD5E1] max-w-[44ch] leading-relaxed">
              {LONG_TERM_PARTNER.detail}
            </p>
          </div>

          <CardCarousel3D
            items={ABOUT_PARTNERSHIP_CARDS}
            getKey={(item) => item.index}
            ariaLabel="Long-Term Technology Partner and Why Choose GVX TECH Carousel"
            stageHeightClass="min-h-[300px] sm:min-h-[325px]"
            cardWidthClass="w-[min(78vw,320px)]"
            cardBaseWidthPx={320}
            renderCard={(item, { isActive }) => (
              <article
                onMouseMove={updateSpotlight}
                className={`spotlight-card min-h-[248px] rounded-2xl border bg-white/94 dark:bg-[#090D16]/92 p-7 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow,background-color] duration-300 ${
                  isActive
                    ? 'border-[#168BFF]/60 dark:border-[#168BFF]/65 shadow-[0_24px_56px_rgba(22,139,255,0.14),0_8px_24px_rgba(124,58,237,0.1)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.72),0_0_26px_rgba(22,139,255,0.14)]'
                    : 'border-[#DCE2EC] dark:border-white/12 shadow-[0_10px_28px_rgba(16,17,20,0.05)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                    {item.index}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#3F4856] dark:text-[#CBD5E1]">
                    <Check className="w-3.5 h-3.5 text-[#0958D9] dark:text-[#38BDF8] shrink-0" strokeWidth={2} />
                    {item.kicker}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#090B10] dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </article>
            )}
          />
        </div>

        {/* Process */}
        <div
          data-reveal=""
          className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
            Our Process
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white mb-6">
            Building Digital Experiences Without Boundaries.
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

        {/* Let's Build Your Digital Future + Smart Automation & Long-Term Partnership */}
        <div
          data-reveal=""
          className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0958D9] dark:text-[#38BDF8]">
              Our Vision
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {DIGITAL_FUTURE_CONTENT.heading}
            </h2>
            {DIGITAL_FUTURE_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#3F4856] dark:text-[#CBD5E1] leading-[1.7]"
              >
                {paragraph}
              </p>
            ))}
            <p className="pt-1 font-display text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#090B10] dark:text-white">
              {DIGITAL_FUTURE_CONTENT.signature}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PARTNERSHIP_ADVANTAGES.map((item) => (
              <article
                key={item.index}
                onMouseMove={updateSpotlight}
                className="spotlight-card rounded-2xl border border-[#DCE2EC] dark:border-[#242D3F] bg-white/90 dark:bg-[#0B0E16]/88 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#3F4856] dark:text-[#94A3B8]">
                    {item.kicker}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#090B10] dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <ClosingCtaBand onNavigate={onNavigate} />
      </div>
    </section>
  );
}
