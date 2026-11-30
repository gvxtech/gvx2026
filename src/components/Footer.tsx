import { BRAND_IDENTITY, INDUSTRIES, SERVICES } from '../data/agencyData';
import { getRouteHref, type PageId } from '../types/navigation';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: PageId) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="relative z-20 bg-white/95 dark:bg-[#05070B]/95 border-t border-[#DCE2EC] dark:border-[#1E2638] pt-14 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pb-16 transition-colors duration-200">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DCE2EC] dark:border-[#242D3F]">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href={getRouteHref('home')}
              onClick={handleNav('home')}
              aria-label="GVX TECH Home"
              className="inline-block"
            >
              <LogoMark size="footer" />
            </a>
            <p className="mt-4 text-sm font-medium text-[#090B10] dark:text-white">
              {BRAND_IDENTITY.tagline}
            </p>
            <p className="mt-2 text-sm text-[#3F4856] dark:text-[#CBD5E1] max-w-[34ch] leading-relaxed">
              {BRAND_IDENTITY.positioning} {BRAND_IDENTITY.message}
            </p>
            <div className="mt-4 space-y-1.5 text-xs font-medium text-[#0958D9] dark:text-[#60A5FA]">
              <p>
                <a href={`mailto:${BRAND_IDENTITY.email}`} className="hover:underline break-all">
                  {BRAND_IDENTITY.email}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
                {BRAND_IDENTITY.phones.map((phone, idx) => (
                  <span key={phone.href} className="inline-flex items-center gap-x-2.5">
                    <a href={phone.href} className="hover:underline">
                      {phone.display}
                    </a>
                    {idx < BRAND_IDENTITY.phones.length - 1 && (
                      <span className="text-[#94A3B8] dark:text-[#475569]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Services Links */}
          <nav aria-label="Footer services navigation" className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3F4856] dark:text-[#94A3B8] mb-4">
              Services
            </p>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={getRouteHref(service.routeId)}
                    onClick={handleNav(service.routeId)}
                    className="text-sm text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#0958D9] dark:hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Industries Links */}
          <nav aria-label="Footer industries navigation" className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3F4856] dark:text-[#94A3B8] mb-4">
              Industries
            </p>
            <ul className="space-y-2.5">
              {INDUSTRIES.map((industry) => (
                <li key={industry.id}>
                  <a
                    href={getRouteHref(industry.routeId)}
                    onClick={handleNav(industry.routeId)}
                    className="text-sm text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#0958D9] dark:hover:text-white transition-colors"
                  >
                    {industry.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company Links */}
          <nav aria-label="Footer company navigation" className="lg:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3F4856] dark:text-[#94A3B8] mb-4">
              Company
            </p>
            <ul className="space-y-2.5">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About GVX TECH' },
                { id: 'services' as PageId, label: 'All Services' },
                { id: 'industries' as PageId, label: 'All Industries' },
                { id: 'portfolio' as PageId, label: 'Portfolio' },
                { id: 'pricing' as PageId, label: 'Pricing Models' },
                { id: 'contact' as PageId, label: 'Contact' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={getRouteHref(item.id)}
                    onClick={handleNav(item.id)}
                    className="text-sm text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#0958D9] dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#3F4856] dark:text-[#CBD5E1]">
            © 2026 GVX TECH. {BRAND_IDENTITY.tagline}
          </p>

          <div className="flex items-center gap-2 text-[#3F4856] dark:text-[#CBD5E1]">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GVX TECH on LinkedIn"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#0958D9] dark:hover:text-[#60A5FA] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
            >
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GVX TECH on X"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#1677FF] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
            >
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4l16 16" />
                <path d="M20 4L4 20" />
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GVX TECH on GitHub"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#1677FF] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
            >
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
