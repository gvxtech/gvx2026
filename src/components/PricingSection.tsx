import { ArrowRight, Check } from 'lucide-react';
import { PRICING_MODELS, PROCESS_STEPS, WHY_CHOOSE_GVX } from '../data/agencyData';
import { ROUTE_BY_ID } from '../data/seoRoutes';
import type { PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { ClosingCtaBand } from './ClosingCtaBand';
import { FaqAccordionSection } from './FaqAccordionSection';
import { MagneticButton } from './MagneticButton';

interface PricingSectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
}

export function PricingSection({ onNavigate }: PricingSectionProps) {
  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage="pricing" onNavigate={(p) => onNavigate(p)} />

        <div className="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-[#DCE2EC] dark:border-[#242D3F]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1] mb-4">
              Engagement Models
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.02]"
              style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)', textWrap: 'balance' }}
            >
              Clear Scope for <span className="gvx-gradient-text">Growing Businesses.</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#2D3542] dark:text-[#E2E8F0] max-w-[44ch] leading-relaxed">
            Every project is scoped transparently around your business requirements—from fast launch
            websites to custom CRM, inventory, mobile apps, and workflow automation.
          </p>
        </div>

        {/* 3 Engagement Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_MODELS.map((model, idx) => {
            const isFeatured = idx === 1;
            return (
              <div
                key={model.index}
                className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between bg-white/92 dark:bg-[#090D16]/90 ${
                  isFeatured
                    ? 'border-[#168BFF]/65 dark:border-[#168BFF]/70 shadow-[0_20px_50px_rgba(22,139,255,0.12)]'
                    : 'border-[#DCE2EC] dark:border-[#1E2638]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                      {model.index} · {model.tier}
                    </span>
                    <span className="text-xs font-medium text-[#3F4856] dark:text-[#94A3B8]">
                      {model.timeline}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.025em] text-[#090B10] dark:text-white">
                    {model.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {model.summary}
                  </p>

                  <p className="mt-4 pt-4 border-t border-[#DCE2EC]/80 dark:border-[#1E2638] text-xs font-medium text-[#090B10] dark:text-white">
                    Ideal for: <span className="font-normal text-[#3F4856] dark:text-[#CBD5E1]">{model.bestFor}</span>
                  </p>

                  <ul className="mt-6 space-y-3">
                    {model.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#2D3542] dark:text-[#CBD5E1] leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#0958D9] dark:text-[#38BDF8] shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]">
                  <MagneticButton
                    onClick={() => onNavigate('contact', model.topicPrefill)}
                    variant={isFeatured ? 'primary' : 'secondary'}
                    size="sm"
                    className="w-full"
                  >
                    Request Scope Proposal
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </MagneticButton>
                </div>
              </div>
            );
          })}
        </div>

        {/* Included Standards & Why GVX TECH */}
        <div
          data-reveal=""
          className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
              Why Choose GVX TECH
            </p>
            <h2 className="font-display text-2xl font-bold text-[#090B10] dark:text-white">
              {WHY_CHOOSE_GVX.heading}
            </h2>
            <p className="mt-3 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
              We provide clear milestone estimates after our discovery conversation so you know exact
              deliverables, timeline, and ongoing support options before development starts.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROCESS_STEPS.slice(0, 4).map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/84 dark:bg-[#090D15]/80 p-5"
              >
                <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums">
                  {stage.step}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#090B10] dark:text-white">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#3F4856] dark:text-[#CBD5E1]">{stage.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <FaqAccordionSection
          kicker="Pricing & Scope FAQ"
          heading="Questions About Project Pricing"
          description="Clear answers on scoping, milestone transparency, phased startup builds, and ongoing support."
          faqs={ROUTE_BY_ID.pricing.faqs ?? []}
        />

        <ClosingCtaBand onNavigate={onNavigate} topic="Project Estimate & Scope" />
      </div>
    </section>
  );
}
