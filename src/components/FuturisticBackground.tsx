import { useEffect, useRef, useState } from 'react';
import {
  initFuturisticScene,
  type FuturisticController,
  type ThemeMode,
} from '../webgl/futuristicScene';

interface FuturisticBackgroundProps {
  theme: ThemeMode;
  transitionKey?: number;
}

export function FuturisticBackground({
  theme,
  transitionKey = 0,
}: FuturisticBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<FuturisticController | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const controller = initFuturisticScene(container, initialThemeRef.current, (lost) => {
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
      controllerRef.current?.triggerPulse();
    }
  }, [transitionKey]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F2F4F8] dark:bg-[#04060A] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Isolated WebGL mount node rendering the 3D futuristic architecture */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Graceful futuristic architectural fallback if WebGL is unavailable */}
      {fallback && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            theme === 'dark'
              ? 'bg-[radial-gradient(circle_at_74%_42%,rgba(59,130,246,0.16),transparent_48%),linear-gradient(180deg,#04060A_0%,#090D16_100%)]'
              : 'bg-[radial-gradient(circle_at_74%_42%,rgba(22,119,255,0.10),transparent_48%),linear-gradient(180deg,#F2F4F8_0%,#E6EBF2_100%)]'
          }`}
        />
      )}

      {/* Measured readability scrim preserving crisp foreground typography contrast */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-[#04060A]/45 via-[#04060A]/15 to-[#04060A]/65'
            : 'bg-gradient-to-b from-[#F2F4F8]/50 via-[#F2F4F8]/20 to-[#F2F4F8]/58'
        }`}
      />
    </div>
  );
}
