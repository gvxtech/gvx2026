import { useEffect, useRef, useState } from 'react';
import {
  initOceanScene,
  type OceanController,
  type ThemeMode,
} from '../webgl/oceanScene';

interface OceanBackgroundProps {
  theme: ThemeMode;
  transitionKey?: number;
}

export function OceanBackground({
  theme,
  transitionKey = 0,
}: OceanBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<OceanController | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const controller = initOceanScene(container, initialThemeRef.current, (lost) => {
        setFallback(lost);
      });
      controllerRef.current = controller;
      return () => {
        controller.dispose();
        controllerRef.current = null;
      };
    } catch {
      setFallback(true);
    }
  }, []);

  useEffect(() => {
    controllerRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (transitionKey > 0) {
      controllerRef.current?.triggerRipple();
    }
  }, [transitionKey]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white dark:bg-black transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Isolated WebGL mount node */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Graceful fallback if WebGL is disabled/lost */}
      {fallback && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              theme === 'dark'
                ? 'linear-gradient(180deg, #000000 0%, #041122 58%, #010409 100%)'
                : 'linear-gradient(180deg, #E6F3FF 0%, #B8DCFA 55%, #1366B8 100%)',
          }}
        />
      )}

      {/* Dual-layer readability scrim: keeps Sun, starlight, & water reflections vivid while protecting typography */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-black/34 via-black/20 to-black/56'
            : 'bg-gradient-to-b from-white/52 via-white/30 to-white/52'
        }`}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(ellipse 56% 52% at 26% 36%, rgba(0, 0, 0, 0.56) 0%, rgba(0, 0, 0, 0.22) 60%, transparent 100%)'
              : 'radial-gradient(ellipse 56% 52% at 26% 36%, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0.25) 58%, transparent 100%)',
        }}
      />
    </div>
  );
}
