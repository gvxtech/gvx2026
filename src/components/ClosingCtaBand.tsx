import { ArrowRight } from 'lucide-react';
import { BRAND_IDENTITY } from '../data/agencyData';
import type { PageId } from '../types/navigation';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/cardTilt';
import { MagneticButton } from './MagneticButton';

interface ClosingCtaBandProps {
  onNavigate: (page: PageId, topic?: string) => void;
  topic?: string;
}

export function ClosingCtaBand({ onNavigate, topic }: ClosingCtaBandProps) {
  return (
    <div
      data-reveal=""
      onMouseMove={handleCardPointerMove}
      onMouseLeave={handleCardPointerLeave}
      className="spotlight-card mt-20 rounded-2xl border border-[#DCE2EC] dark:border-[#1E2638] bg-white/88 dark:bg-[#090D15]/84 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 transition-[border-color,transform,box-shadow,background-color] duration-200 ease-out"
    >
      <div className="max-w-xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0958D9] dark:text-[#38BDF8] mb-3">
          {BRAND_IDENTITY.tagline}
        </p>
        <h2
          className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
          style={{ textWrap: 'balance' }}
        >
          {BRAND_IDENTITY.closingCta.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
          {BRAND_IDENTITY.closingCta.description}
        </p>
      </div>
      <div className="shrink-0">
        <MagneticButton
          onClick={() => onNavigate('contact', topic)}
          variant="primary"
          size="md"
        >
          {BRAND_IDENTITY.closingCta.ctaLabel}
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </MagneticButton>
      </div>
    </div>
  );
}
