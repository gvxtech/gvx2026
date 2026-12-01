import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  NAV_PAGES,
  getRouteHref,
  isNavItemActive,
  type PageId,
} from '../types/navigation';
import type { ThemeMode } from '../webgl/reactiveOrbScene';
import { LogoMark } from './LogoMark';
import { MagneticButton } from './MagneticButton';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  activePage: PageId;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onNavigate: (page: PageId) => void;
}

/* =========================================
   SOCIAL MEDIA LINKS
========================================= */

function SocialLinks() {
  const socialLinks = [
    {
      name: 'YouTube',
      href: 'https://youtube.com/@gvx-tech?si=-TyyD5-u2ElpiIj8',
      color: 'hover:text-[#FF0000]',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/gvxtech?lqvp=dTVieHgyNXpjY3c4',
      color: 'hover:text-[#E1306C]',
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="18"
            cy="6"
            r="1"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/share/1Dw32KYoEW/',
      color: 'hover:text-[#1877F2]',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.39H7.08V12h3.045V9.36c0-3.005 1.79-4.665 4.53-4.665 1.312 0 2.685.234 2.685.234v2.955h-1.512c-1.49 0-1.953.924-1.953 1.872V12h3.322l-.531 3.46h-2.791v8.39A12.002 12.002 0 0 0 24 12Z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gvx-technologies-562062452?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      color: 'hover:text-[#0A66C2]',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.04 18.67H5.08V9.15h2.96v9.52ZM6.56 7.85a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.11 10.82h-2.96v-4.63c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.71H9.45V9.15h2.84v1.3h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.22Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex items-center gap-0.5 sm:gap-1 text-[#3F4856] dark:text-[#CBD5E1]">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GVX TECH on ${social.name}`}
          title={social.name}
          className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg ${social.color} hover:bg-[#F5F7FA] dark:hover:bg-[#101521] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]`}
        >
          <span className="block w-[17px] h-[17px] sm:w-[19px] sm:h-[19px]">
            {social.icon}
          </span>
        </a>
      ))}
    </div>
  );
}

/* =========================================
   HEADER COMPONENT
========================================= */

export function Header({
  activePage,
  theme,
  onThemeChange,
  onNavigate,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Scroll Detection */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  /* Close Mobile Menu on Escape / Desktop Resize */
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const desktopMq = window.matchMedia('(min-width: 1024px)');

    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    desktopMq.addEventListener('change', onMediaChange);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktopMq.removeEventListener('change', onMediaChange);
    };
  }, [mobileOpen]);

  /* Navigation Handler */
  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-200 pt-[env(safe-area-inset-top)] ${
        mobileOpen
          ? 'bg-white/96 dark:bg-[#05070B]/96 border-b border-[#DCE2EC] dark:border-[#1E2638]'
          : scrolled
            ? 'bg-white/92 dark:bg-[#05070B]/90 border-b border-[#DCE2EC]/60 dark:border-[#1E2638]/65'
            : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* =====================================
          HEADER MAIN CONTAINER
      ===================================== */}

      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">

        {/* BRAND LOGO */}

        <a
          href={getRouteHref('home')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded-md"
          aria-label="GVX TECH Home"
        >
          <LogoMark theme={theme} />
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_PAGES.map((item) => {
            const isActive = isNavItemActive(activePage, item.id);

            return (
              <a
                key={item.id}
                href={getRouteHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#1677FF] dark:after:bg-[#60A5FA] after:transition-[width] after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded-sm ${
                  isActive
                    ? 'text-[#090B10] dark:text-white after:w-full'
                    : 'text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#090B10] dark:hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* =====================================
            RIGHT SIDE ACTIONS
        ===================================== */}

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">

          {/* SOCIAL ICONS - DESKTOP & TABLET */}

          <div className="hidden sm:flex">
            <SocialLinks />
          </div>

          {/* THEME SWITCHER */}

          <ThemeToggle
            theme={theme}
            onChange={onThemeChange}
          />

          {/* LET'S TALK CTA */}

          <MagneticButton
            onClick={() => handleLinkClick('contact')}
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Let’s Talk
          </MagneticButton>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-lg border border-[#DCE2EC]/80 dark:border-[#242D3F]/80 bg-white/85 dark:bg-[#0B0E16]/85 text-[#090B10] dark:text-white hover:bg-white dark:hover:bg-[#151C2C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* =====================================
          MOBILE & TABLET DRAWER
      ===================================== */}

      {mobileOpen && (
        <>
          {/* BACKDROP */}

          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-16 z-40 bg-[#090B10]/30 dark:bg-black/55"
          />

          {/* DRAWER */}

          <div
            data-lenis-prevent
            className="lg:hidden relative z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-white/98 dark:bg-[#05070B]/98 border-b border-[#DCE2EC] dark:border-[#1E2638] px-5 sm:px-6 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-[680px] flex flex-col gap-1"
            >
              {/* MOBILE NAVIGATION LINKS */}

              {NAV_PAGES.map((item) => {
                const isActive = isNavItemActive(activePage, item.id);

                return (
                  <a
                    key={item.id}
                    href={getRouteHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[44px] flex items-center py-2.5 text-base font-medium transition-colors border-b border-[#DCE2EC]/70 dark:border-[#242D3F]/70 last:border-b-0 ${
                      isActive
                        ? 'text-[#0958D9] dark:text-[#60A5FA]'
                        : 'text-[#090B10] dark:text-white hover:text-[#1677FF]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              {/* MOBILE SOCIAL MEDIA */}

         
<div className="sm:hidden pt-5 pb-3 mt-2 border-t border-[#DCE2EC]/70 dark:border-[#242D3F]/70">

  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-4 text-center">
    Follow GVX TECH
  </p>

  <div className="flex justify-center items-center w-full">
    <SocialLinks />
  </div>

</div>


              {/* MOBILE LET'S TALK BUTTON */}

              <div className="pt-3 sm:hidden">
                <MagneticButton
                  onClick={() => handleLinkClick('contact')}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  Let’s Talk
                </MagneticButton>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
