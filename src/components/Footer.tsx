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

  {/* YouTube */}
  <a
    href="https://youtube.com/@gvx-tech?si=-TyyD5-u2ElpiIj8"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GVX TECH on YouTube"
    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#FF0000] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
  >
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/gvxtech?lqvp=dTVieHgyNXpjY3c4"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GVX TECH on Instagram"
    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#E1306C] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
  >
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  </a>

  {/* Facebook */}
  <a
    href="https://www.facebook.com/share/1Dw32KYoEW/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GVX TECH on Facebook"
    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#1877F2] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
  >
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.39H7.08V12h3.045V9.36c0-3.005 1.79-4.665 4.53-4.665 1.312 0 2.685.234 2.685.234v2.955h-1.512c-1.49 0-1.953.924-1.953 1.872V12h3.322l-.531 3.46h-2.791v8.39A12.002 12.002 0 0 0 24 12Z" />
    </svg>
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/gvx-technologies-562062452?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GVX TECH on LinkedIn"
    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg hover:text-[#0A66C2] hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors"
  >
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.04 18.67H5.08V9.15h2.96v9.52ZM6.56 7.85a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.11 10.82h-2.96v-4.63c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.71H9.45V9.15h2.84v1.3h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.22Z" />
    </svg>
  </a>

</div>

        </div>
      </div>
    </footer>
  );
}
