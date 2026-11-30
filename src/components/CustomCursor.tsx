import { useEffect, useId, useRef, useState } from 'react';

type CursorMode = 'default' | 'pointer' | 'view' | 'text';

const RING_RADIUS = 21.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function CustomCursor() {
  const gradientId = useId();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    evaluate();

    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);
    return () => {
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let targetScroll = 0;
    let smoothScroll = 0;
    let rafId = 0;
    let isVisible = false;
    let lastTarget: EventTarget | null = null;

    let cachedScrollable = 0;

    const updateScrollBounds = () => {
      cachedScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (cachedScrollable <= 12) {
        targetScroll = 0;
        return;
      }
      targetScroll = Math.min(Math.max(window.scrollY / cachedScrollable, 0), 1);
    };

    const readScrollProgress = () => {
      if (cachedScrollable <= 12) {
        targetScroll = 0;
        return;
      }
      targetScroll = Math.min(Math.max(window.scrollY / cachedScrollable, 0), 1);
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        return 'text';
      }
      if (target.closest('[data-cursor="view"]')) {
        return 'view';
      }
      if (target.closest('a, button, [role="button"], [data-cursor="pointer"]')) {
        return 'pointer';
      }
      return 'default';
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      if (e.target !== lastTarget) {
        lastTarget = e.target;
        setMode(resolveMode(e.target));
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onMouseLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    let lastTime = 0;
    const scheduleLoop = () => {
      if (rafId !== 0 || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    const animate = (now: number) => {
      rafId = 0;
      if (document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const alpha = 1 - Math.exp(-11 * dt);
      ringX += (targetX - ringX) * alpha;
      ringY += (targetY - ringY) * alpha;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }

      // Smoothly damp circular scroll-progress arc directly via SVG strokeDashoffset (zero React re-renders or layout reflows)
      readScrollProgress();
      const scrollAlpha = 1 - Math.exp(-14 * dt);
      smoothScroll += (targetScroll - smoothScroll) * scrollAlpha;
      if (progressCircleRef.current) {
        const dashOffset = RING_CIRCUMFERENCE * (1 - smoothScroll);
        progressCircleRef.current.style.strokeDashoffset = dashOffset.toFixed(2);
      }

      const ringSettled = Math.abs(targetX - ringX) < 0.08 && Math.abs(targetY - ringY) < 0.08;
      const scrollSettled = Math.abs(targetScroll - smoothScroll) < 0.0004;
      if (!ringSettled || !scrollSettled) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onPointerMoveWake = (e: PointerEvent) => {
      onPointerMove(e);
      scheduleLoop();
    };

    const onScrollWake = () => {
      readScrollProgress();
      scheduleLoop();
    };

    const onResizeWake = () => {
      updateScrollBounds();
      scheduleLoop();
    };

    const onVisibilityWake = () => {
      if (!document.hidden) {
        scheduleLoop();
      } else if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    updateScrollBounds();

    const docResizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => onResizeWake())
        : null;
    docResizeObserver?.observe(document.documentElement);

    window.addEventListener('pointermove', onPointerMoveWake, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScrollWake, { passive: true });
    window.addEventListener('resize', onResizeWake, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityWake);
    document.addEventListener('mouseleave', onMouseLeave);
    scheduleLoop();

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      if (rafId !== 0) cancelAnimationFrame(rafId);
      docResizeObserver?.disconnect();
      window.removeEventListener('pointermove', onPointerMoveWake);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScrollWake);
      window.removeEventListener('resize', onResizeWake);
      document.removeEventListener('visibilitychange', onVisibilityWake);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isText = mode === 'text';
  const isView = mode === 'view';
  const isPointer = mode === 'pointer';

  return (
    <>
      {/* Fluid Damped Trailing Ring with Circular Scroll-Progress Arc */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] transition-opacity duration-200 ${
          visible && !isText ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`relative flex items-center justify-center rounded-full transition-[width,height,margin,background-color,transform] duration-200 ease-out ${
            isView
              ? '-ml-8 -mt-8 h-16 w-16 bg-gradient-to-br from-[#0369D5] to-[#7C3AED] text-white shadow-[0_10px_28px_rgba(124,58,237,0.3)]'
              : isPointer
              ? '-ml-6 -mt-6 h-12 w-12 bg-[#0369D5]/10 dark:bg-[#8B5CF6]/15'
              : '-ml-[18px] -mt-[18px] h-9 w-9 bg-transparent'
          } ${pressed ? 'scale-90' : 'scale-100'}`}
        >
          <svg
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90 overflow-visible"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isView ? '#E0F2FE' : '#168BFF'} />
                <stop offset="55%" stopColor={isView ? '#FFFFFF' : '#7C3AED'} />
                <stop offset="100%" stopColor={isView ? '#DDD6FE' : '#38BDF8'} />
              </linearGradient>
            </defs>

            {/* Subtle Base Track Ring */}
            <circle
              cx="24"
              cy="24"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth={isView ? 1.5 : 1.75}
              className={
                isView
                  ? 'text-white/25'
                  : isPointer
                  ? 'text-[#0369D5]/25 dark:text-[#A78BFA]/25'
                  : 'text-[#0369D5]/22 dark:text-[#A78BFA]/24'
              }
            />

            {/* Dynamic Scroll-Progress Fill Arc */}
            <circle
              ref={progressCircleRef}
              cx="24"
              cy="24"
              r={RING_RADIUS}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={isView ? 2.1 : 2.35}
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>

          {isView && (
            <span className="relative z-10 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
              View
            </span>
          )}
        </div>
      </div>

      {/* Zero-Latency Precision Inner Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150 ${
          visible && !isText && !isView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`-ml-1 -mt-1 h-2 w-2 rounded-full bg-[#0369D5] dark:bg-[#A78BFA] transition-transform duration-150 ${
            pressed ? 'scale-75' : isPointer ? 'scale-125' : 'scale-100'
          }`}
        />
      </div>
    </>
  );
}
