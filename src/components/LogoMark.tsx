import { useEffect, useState } from 'react';
import { resolvePublicAsset } from '../types/navigation';
import type { ThemeMode } from '../webgl/reactiveOrbScene';

interface LogoMarkProps {
  size?: 'header' | 'footer';
  theme?: ThemeMode;
  className?: string;
}

function getDomTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export function LogoMark({ size = 'header', theme, className = '' }: LogoMarkProps) {
  const [imgError, setImgError] = useState(false);
  const [observedTheme, setObservedTheme] = useState<ThemeMode>(getDomTheme);

  useEffect(() => {
    if (theme) return;
    setObservedTheme(getDomTheme());
    const observer = new MutationObserver(() => {
      setObservedTheme(getDomTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, [theme]);

  const activeTheme = theme ?? observedTheme;
  const isDark = activeTheme === 'dark';

  if (imgError) {
    return (
      <span
        className={`gvx-logo-simple inline-flex items-center font-display text-lg font-bold tracking-[-0.03em] text-[#0A2463] dark:text-[#E2E8F0] whitespace-nowrap shrink-0 select-none ${className}`}
      >
        GVX <span className="ml-1 gvx-gradient-text">TECH</span>
      </span>
    );
  }

  const heightClass = size === 'footer' ? 'h-12 sm:h-14' : 'h-9 sm:h-10';
  const webpSrc = resolvePublicAsset(
    isDark ? 'assets/gvx-logo-dark-theme.webp' : 'assets/gvx-logo-light-theme.webp'
  );
  const pngSrc = resolvePublicAsset(
    isDark ? 'assets/gvx-logo-dark-theme.png' : 'assets/gvx-logo-light-theme.png'
  );

  return (
    <span className={`gvx-logo-simple inline-flex items-center shrink-0 select-none ${className}`}>
      <picture className="inline-flex items-center">
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={pngSrc}
          alt="GVX TECH — Ideas Into Digital Reality"
          width={1296}
          height={547}
          decoding="async"
          fetchPriority={size === 'header' ? 'high' : 'low'}
          onError={() => setImgError(true)}
          className={`${heightClass} w-auto object-contain bg-transparent select-none shrink-0`}
          draggable={false}
        />
      </picture>
    </span>
  );
}
