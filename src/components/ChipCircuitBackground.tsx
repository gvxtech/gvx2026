import { useEffect, useRef, useState } from 'react';
import {
  initChipCircuitScene,
  type ChipCircuitController,
  type ThemeMode,
} from '../webgl/chipCircuitScene';

interface ChipCircuitBackgroundProps {
  theme: ThemeMode;
  transitionKey?: number;
}

export function ChipCircuitBackground({
  theme,
  transitionKey = 0,
}: ChipCircuitBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<ChipCircuitController | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const controller = initChipCircuitScene(container, initialThemeRef.current, (lost) => {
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
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              theme === 'dark'
                ? 'radial-gradient(circle at 30% 20%, rgba(22, 119, 255, 0.16), transparent 60%)'
                : 'radial-gradient(circle at 30% 20%, rgba(22, 119, 255, 0.08), transparent 60%)',
          }}
        />
      )}

      {/* Dual-layer readability scrim ensuring crisp typographic contrast over the 3D chip circuit */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-black/68 via-black/48 to-black/78'
            : 'bg-gradient-to-b from-white/80 via-white/64 to-white/82'
        }`}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(ellipse at 50% 34%, rgba(0, 0, 0, 0.46) 0%, transparent 74%)'
              : 'radial-gradient(ellipse at 50% 34%, rgba(255, 255, 255, 0.5) 0%, transparent 74%)',
        }}
      />
    </div>
  );
}
