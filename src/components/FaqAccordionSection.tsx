import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/seoRoutes';

interface FaqAccordionSectionProps {
  kicker?: string;
  heading?: string;
  description?: string;
  faqs: FaqItem[];
}

export function FaqAccordionSection({
  kicker = 'Frequently Asked Questions',
  heading = 'Common Questions & Answers',
  description,
  faqs,
}: FaqAccordionSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  if (faqs.length === 0) return null;

  return (
    <div
      data-reveal=""
      className="mt-16 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#94A3B8] mb-2">
            {kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white">
            {heading}
          </h2>
          {description && (
            <p className="mt-3 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <div className="lg:col-span-8 divide-y divide-[#DCE2EC] dark:divide-[#1E2638] rounded-2xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/88 dark:bg-[#090D16]/86 overflow-hidden">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `${baseId}-btn-${idx}`;
            const panelId = `${baseId}-panel-${idx}`;

            return (
              <div key={faq.question} className="transition-colors">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[56px] px-5 sm:px-7 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F5F7FA]/80 dark:hover:bg-[#101521]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#168BFF]"
                  >
                    <span className="flex items-start gap-3.5 sm:gap-4">
                      <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#38BDF8] tabular-nums pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-[#090B10] dark:text-white leading-snug">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 text-[#3F4856] dark:text-[#94A3B8] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0958D9] dark:text-[#38BDF8]' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-7 pb-5 pl-12 sm:pl-[3.85rem] text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
