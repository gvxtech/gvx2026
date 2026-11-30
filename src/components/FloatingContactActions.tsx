import { Phone } from 'lucide-react';
import { BRAND_IDENTITY } from '../data/agencyData';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.04 2C6.51 2 2.04 6.47 2.04 12c0 1.76.46 3.48 1.34 5L2 22l5.14-1.35A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2Zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.64-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z"
      />
    </svg>
  );
}

export function FloatingContactActions() {
  const callPhone = BRAND_IDENTITY.phones[1];

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      <a
        href={callPhone.href}
        aria-label={`Call GVX TECH at ${callPhone.display}`}
        title={`Call ${callPhone.display}`}
        className="pointer-events-auto inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#DCE2EC] dark:border-[#242D3F] bg-white/95 dark:bg-[#0B0E16]/95 text-[#0958D9] dark:text-[#60A5FA] hover:border-[#1677FF] dark:hover:border-[#60A5FA] hover:bg-[#F5F8FF] dark:hover:bg-[#12192A] shadow-[0_8px_22px_rgba(9,11,16,0.12)] dark:shadow-[0_10px_26px_rgba(0,0,0,0.52)] transition-[border-color,background-color,color,transform,box-shadow] duration-150 hover:scale-[1.04] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#05070B]"
      >
        <Phone className="w-5 h-5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
      </a>

      <a
        href={BRAND_IDENTITY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GVX TECH on WhatsApp"
        title="WhatsApp GVX TECH"
        className="pointer-events-auto inline-flex items-center justify-center w-12 h-12 rounded-xl border border-white/20 bg-gradient-to-br from-[#014FA1] via-[#1677FF] to-[#6D28D9] hover:from-[#0958D9] hover:via-[#1677FF] hover:to-[#7C3AED] text-white shadow-[0_8px_24px_rgba(22,119,255,0.3)] dark:shadow-[0_10px_28px_rgba(109,40,217,0.38)] transition-[filter,transform,box-shadow] duration-150 hover:brightness-105 hover:scale-[1.04] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#05070B]"
      >
        <WhatsAppIcon className="w-5 h-5" />
      </a>
    </div>
  );
}
