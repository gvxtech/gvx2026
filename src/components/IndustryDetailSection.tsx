import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES, SERVICES } from '../data/agencyData';
import { getRouteHref, type PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { ClosingCtaBand } from './ClosingCtaBand';
import { MagneticButton } from './MagneticButton';
import { ShowcaseIconPanel } from './ShowcaseIconPanel';

interface IndustryDetailSectionProps {
  routeId: PageId;
  onNavigate: (page: PageId, topic?: string) => void;
}

export function IndustryDetailSection({ routeId, onNavigate }: IndustryDetailSectionProps) {
  const industry = INDUSTRIES.find((i) => i.routeId === routeId) ?? INDUSTRIES[0];
  const recommendedServices = SERVICES.filter((s) =>
    industry.recommendedServices.includes(s.routeId)
  );

  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs currentPage={industry.routeId} onNavigate={(p) => onNavigate(p)} />

        {/* Hero Row */}
        <div className="stagger-item pb-12 border-b border-[#DCE2EC] dark:border-[#242D3F] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0958D9] dark:text-[#60A5FA] mb-4">
              {industry.title} · {industry.capability}
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)', textWrap: 'balance' }}
            >
              {industry.headline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#2D3542] dark:text-[#E2E8F0] leading-[1.7] max-w-[58ch]">
              {industry.longSummary}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => onNavigate('contact', `${industry.title} Solution`)}
                variant="primary"
                size="md"
              >
                Discuss Your {industry.title.split(',')[0]} Project
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </MagneticButton>
              <a
                href={getRouteHref('industries')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('industries');
                }}
                className="text-sm font-medium text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#0958D9] dark:hover:text-[#60A5FA] transition-colors"
              >
                View All Industries
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="group aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#DCE2EC] dark:border-[#242D3F]">
              <ShowcaseIconPanel id={industry.id} size="modal" />
            </div>
          </div>
        </div>

        {/* Operational Challenges Solved */}
        <div data-reveal="" className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 p-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
              Challenges We Solve
            </p>
            <h2 className="font-display text-xl font-bold text-[#090B10] dark:text-white mb-5">
              Common Operational Bottlenecks
            </h2>
            <ul className="space-y-4">
              {industry.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0958D9] dark:text-[#60A5FA] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {industry.solutions.map((solution, idx) => (
              <div
                key={solution.title}
                className="rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/88 dark:bg-[#090D15]/84 p-6"
              >
                <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#090B10] dark:text-white">
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                  {solution.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Services */}
        <div
          data-reveal=""
          className="mt-14 pt-12 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
            Recommended Services
          </p>
          <h2 className="font-display text-2xl font-bold text-[#090B10] dark:text-white mb-6">
            Core Capabilities for {industry.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedServices.map((srv) => (
              <a
                key={srv.id}
                href={getRouteHref(srv.routeId)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(srv.routeId);
                }}
                className="group rounded-xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/86 dark:bg-[#090D15]/82 hover:border-[#1677FF]/55 p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#090B10] dark:text-white group-hover:text-[#0958D9] dark:group-hover:text-[#60A5FA] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0958D9] dark:text-[#60A5FA]">
                  Explore {srv.title}
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </a>
            ))}
          </div>
        </div>

        <ClosingCtaBand onNavigate={onNavigate} topic={industry.title} />
      </div>
    </section>
  );
}
