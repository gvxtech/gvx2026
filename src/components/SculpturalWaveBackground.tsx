import { useEffect, useRef, useState } from 'react';
import { resolvePublicAsset } from '../types/navigation';
import {
  initSculpturalWaveScene,
  type SculpturalWaveController,
  type ThemeMode,
} from '../webgl/sculpturalWaveScene';

interface SculpturalWaveBackgroundProps {
  theme: ThemeMode;
  transitionKey?: number;
}

export function SculpturalWaveBackground({
  theme,
  transitionKey = 0,
}: SculpturalWaveBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SculpturalWaveController | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const controller = initSculpturalWaveScene(container, initialThemeRef.current, (lost) => {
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF6F5] dark:bg-black transition-colors duration-300"
      aria-hidden="true"
    >
      <div ref={mountRef} className="w-full h-full" />

      {fallback && (
        <img
          src={resolvePublicAsset('assets/aistudio/pexels-steve-34939151_4e6c0119.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${
            theme === 'dark'
              ? 'grayscale opacity-75 brightness-[0.38] contrast-[1.35]'
              : 'opacity-45 brightness-[1.32] contrast-[0.82]'
          }`}
        />
      )}

      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-black/62 via-black/30 to-black/78'
            : 'bg-gradient-to-b from-white/58 via-white/30 to-white/62'
        }`}
      />
    </div>
  );
}
