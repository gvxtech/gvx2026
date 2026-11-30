import { useEffect, useRef, useState } from 'react';
import {
  initHoneycombScene,
  type HoneycombController,
  type ThemeMode,
} from '../webgl/honeycombScene';

interface HoneycombBackgroundProps {
  theme: ThemeMode;
  transitionKey?: number;
}

export function HoneycombBackground({ theme, transitionKey = 0 }: HoneycombBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<HoneycombController | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const controller = initHoneycombScene(container, initialThemeRef.current, (lost) => {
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F7F4EC] dark:bg-[#06070A] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Isolated WebGL mount node */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Graceful non-WebGL architectural fallback */}
      {fallback && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              theme === 'dark'
                ? 'radial-gradient(circle at 18% 22%, rgba(255, 138, 31, 0.14), transparent 46%), radial-gradient(circle at 82% 78%, rgba(255, 106, 26, 0.12), transparent 50%), linear-gradient(180deg, #06070A 0%, #0E1118 100%)'
                : 'radial-gradient(circle at 18% 22%, rgba(227, 184, 102, 0.18), transparent 48%), radial-gradient(circle at 82% 78%, rgba(212, 200, 180, 0.22), transparent 52%), linear-gradient(180deg, #FAF8F4 0%, #EFEAE0 100%)',
          }}
        />
      )}

      {/* Atmospheric center-clean editorial scrim: keeps typography razor-sharp in the center while corners & edges shine */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-[#06070A]/42 via-transparent to-[#06070A]/58'
            : 'bg-gradient-to-b from-[#F7F4EC]/44 via-[#F7F4EC]/16 to-[#F7F4EC]/48'
        }`}
      />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(ellipse 62% 54% at 44% 40%, rgba(6, 7, 10, 0.56) 0%, rgba(6, 7, 10, 0.24) 62%, transparent 100%)'
              : 'radial-gradient(ellipse 62% 54% at 44% 40%, rgba(247, 244, 236, 0.68) 0%, rgba(247, 244, 236, 0.28) 62%, transparent 100%)',
        }}
      />
    </div>
  );
}
