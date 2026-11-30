import { useEffect, useRef, useState } from 'react';
import {
  initOuterSpaceScene,
  type OuterSpaceController,
  type ThemeMode,
} from '../webgl/outerSpaceScene';

interface OuterSpaceBackgroundProps {
  theme: ThemeMode;
  transitionKey?: number;
}

export function OuterSpaceBackground({
  theme,
  transitionKey = 0,
}: OuterSpaceBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<OuterSpaceController | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const controller = initOuterSpaceScene(container, initialThemeRef.current, (lost) => {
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F4F7FB] dark:bg-[#02030A] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Isolated WebGL mount node rendering the 3D outer space environment */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Graceful cosmic gradient fallback if WebGL is unavailable or context is lost */}
      {fallback && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            theme === 'dark'
              ? 'bg-[radial-gradient(ellipse_at_75%_35%,rgba(22,119,255,0.22),transparent_55%),radial-gradient(ellipse_at_20%_70%,rgba(56,189,248,0.14),transparent_50%),linear-gradient(180deg,#02030A_0%,#060A18_100%)]'
              : 'bg-[radial-gradient(ellipse_at_75%_35%,rgba(22,119,255,0.12),transparent_55%),linear-gradient(180deg,#F4F7FB_0%,#E9F0FA_100%)]'
          }`}
        />
      )}

      {/* Measured contrast scrim ensuring crisp typographic legibility across all sections */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-[#02030A]/45 via-[#02030A]/15 to-[#02030A]/65'
            : 'bg-gradient-to-b from-white/55 via-white/25 to-white/60'
        }`}
      />
    </div>
  );
}
