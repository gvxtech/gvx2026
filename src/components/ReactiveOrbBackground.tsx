import { useEffect, useRef, useState } from 'react';
import type { ReactiveOrbController, ThemeMode } from '../webgl/reactiveOrbScene';

interface ReactiveOrbBackgroundProps {
  theme: ThemeMode;
  isHeroView?: boolean;
  transitionKey?: number;
}

export function ReactiveOrbBackground({
  theme,
  isHeroView = true,
  transitionKey = 0,
}: ReactiveOrbBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<ReactiveOrbController | null>(null);
  const latestThemeRef = useRef<ThemeMode>(theme);
  const latestHeroRef = useRef<boolean>(isHeroView);
  const [fallback, setFallback] = useState(false);

  latestThemeRef.current = theme;
  latestHeroRef.current = isHeroView;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;

    import('../webgl/reactiveOrbScene')
      .then(({ initReactiveOrbScene }) => {
        if (cancelled || !mountRef.current) return;
        const controller = initReactiveOrbScene(
          mountRef.current,
          latestThemeRef.current,
          latestHeroRef.current,
          (lost) => {
            setFallback(lost);
          }
        );
        controllerRef.current = controller;
      })
      .catch(() => {
        if (!cancelled) {
          setFallback(true);
        }
      });

    return () => {
      cancelled = true;
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    controllerRef.current?.setFocusMode(isHeroView);
  }, [isHeroView]);

  useEffect(() => {
    if (transitionKey > 0) {
      controllerRef.current?.triggerPulse();
    }
  }, [transitionKey]);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 w-full h-lvh min-h-screen z-0 overflow-hidden bg-white dark:bg-[#05070B] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Isolated WebGL mount node */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Graceful CSS fallback if WebGL is unavailable */}
      {fallback && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              theme === 'dark'
                ? 'radial-gradient(circle at 72% 48%, rgba(168, 85, 247, 0.22) 0%, rgba(109, 40, 217, 0.16) 30%, rgba(3, 105, 213, 0.14) 54%, transparent 72%)'
                : 'radial-gradient(circle at 72% 48%, rgba(124, 58, 237, 0.2) 0%, rgba(3, 105, 213, 0.14) 36%, transparent 68%)',
          }}
        />
      )}

      {/* Mobile & Tablet centered scrim so Hero copy stays crisp over centered 3D badges */}
      <div
        className="lg:hidden pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage:
            theme === 'dark'
              ? isHeroView
                ? 'radial-gradient(ellipse 92% 72% at 50% 38%, rgba(5, 7, 11, 0.72) 0%, rgba(5, 7, 11, 0.34) 68%, rgba(5, 7, 11, 0.22) 100%)'
                : 'radial-gradient(ellipse 90% 90% at 50% 45%, rgba(5, 7, 11, 0.68) 0%, rgba(5, 7, 11, 0.48) 100%)'
              : isHeroView
                ? 'radial-gradient(ellipse 92% 72% at 50% 38%, rgba(255, 255, 255, 0.68) 0%, rgba(255, 255, 255, 0.28) 68%, rgba(255, 255, 255, 0.14) 100%)'
                : 'radial-gradient(ellipse 90% 90% at 50% 45%, rgba(255, 255, 255, 0.54) 0%, rgba(255, 255, 255, 0.32) 100%)',
        }}
      />

      {/* Desktop split readability scrim */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage:
            theme === 'dark'
              ? isHeroView
                ? 'radial-gradient(ellipse 50% 66% at 22% 44%, rgba(5, 7, 11, 0.62) 0%, rgba(5, 7, 11, 0.18) 62%, transparent 100%)'
                : 'radial-gradient(ellipse 85% 85% at 50% 45%, rgba(5, 7, 11, 0.66) 0%, rgba(5, 7, 11, 0.44) 100%)'
              : isHeroView
                ? 'radial-gradient(ellipse 40% 56% at 18% 44%, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.08) 52%, transparent 100%)'
                : 'radial-gradient(ellipse 85% 85% at 50% 45%, rgba(255, 255, 255, 0.46) 0%, rgba(255, 255, 255, 0.26) 100%)',
        }}
      />
    </div>
  );
}
