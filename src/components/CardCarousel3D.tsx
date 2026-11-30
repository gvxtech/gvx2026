import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CardCarousel3DProps<T> {
  items: readonly T[];
  getKey: (item: T) => string;
  ariaLabel: string;
  stageHeightClass?: string;
  cardWidthClass?: string;
  cardBaseWidthPx?: number;
  autoPlayMs?: number;
  onActiveChange?: (activeIndex: number) => void;
  renderCard: (item: T, state: { isActive: boolean; index: number }) => ReactNode;
}

function getSignedRelSlot(slotIndex: number, progress: number, totalSlots: number): number {
  let diff = (((slotIndex - progress) % totalSlots) + totalSlots) % totalSlots;
  if (diff > totalSlots / 2) diff -= totalSlots;
  return diff;
}

function computeOpacity(absSlot: number): number {
  if (absSlot <= 1) return 1 - absSlot * 0.16;
  if (absSlot <= 2) return 0.84 - (absSlot - 1) * 0.38;
  if (absSlot < 2.48) return Math.max(0, 0.46 * (1 - (absSlot - 2) / 0.48));
  return 0;
}

function computeDepthOfFieldFilter(absSlot: number, isMobile: boolean): string {
  if (isMobile || absSlot <= 0.22) return 'none';
  const depthFactor = Math.min((absSlot - 0.22) / 1.78, 1.15);
  const rawBlur = Math.pow(depthFactor, 1.15) * 3.6;
  const blurPx = Math.round(rawBlur * 2) / 2;
  if (blurPx < 0.5) return 'none';
  const saturate = 1 - Math.min(depthFactor, 1) * 0.14;
  return `blur(${blurPx.toFixed(1)}px) saturate(${saturate.toFixed(2)})`;
}

export function CardCarousel3D<T>({
  items,
  getKey,
  ariaLabel,
  stageHeightClass = 'min-h-[420px] sm:min-h-[450px]',
  cardWidthClass = 'w-[min(74vw,310px)]',
  cardBaseWidthPx = 310,
  autoPlayMs = 4600,
  onActiveChange,
  renderCard,
}: CardCarousel3DProps<T>) {
  const totalItems = items.length;

  // Tile items into 10-12 angular slots so even 3-5 items form a dense, closed 360deg cylinder
  const { totalSlots, slotAngleDeg, slotAngleRad } = useMemo(() => {
    if (totalItems <= 1) {
      return { totalSlots: Math.max(totalItems, 1), slotAngleDeg: 0, slotAngleRad: 0 };
    }
    let repeats = 1;
    while (totalItems * repeats < 10) {
      repeats += 1;
    }
    const slots = totalItems * repeats;
    const deg = 360 / slots;
    return {
      totalSlots: slots,
      slotAngleDeg: deg,
      slotAngleRad: (deg * Math.PI) / 180,
    };
  }, [totalItems]);

  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageWidthRef = useRef<number>(1120);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animRef = useRef<{ progress: number }>({ progress: 0 });
  const lastReportedItemRef = useRef<number>(0);

  // Interaction & auto-orbit state kept in refs so 60 FPS updates never trigger unnecessary re-renders
  const isHoveredOrFocusedRef = useRef(false);
  const isUserInteractingRef = useRef(false);
  const inactivityTimerRef = useRef<number | null>(null);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const wheelTargetRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const suppressClickTimerRef = useRef<number | null>(null);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocitySlotsPerSec: number;
    startProgress: number;
    lockedAxis: 'none' | 'x' | 'y';
  } | null>(null);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync active item index only when rounded center slot changes card identity
  const syncActiveItemFromProgress = useCallback(
    (progress: number) => {
      if (totalItems <= 0) return;
      const nearestSlot = Math.round(progress);
      const nextItemIdx = ((nearestSlot % totalItems) + totalItems) % totalItems;
      if (nextItemIdx !== lastReportedItemRef.current) {
        lastReportedItemRef.current = nextItemIdx;
        setActiveItemIndex(nextItemIdx);
        onActiveChange?.(nextItemIdx);
      }
    },
    [onActiveChange, totalItems]
  );

  // Core GPU-accelerated concave cylinder evaluator (runs inside GSAP onUpdate & drag frames)
  const applyCylinderLayout = useCallback(
    (progress: number) => {
      if (reducedMotion || totalSlots <= 1) return;

      const w = Math.max(stageWidthRef.current, 280);
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 960;

      const effectiveCardWidth = isMobile
        ? Math.min(w * 0.78, cardBaseWidthPx * 0.88)
        : isTablet
          ? Math.min(w * 0.54, cardBaseWidthPx * 0.94)
          : Math.min(w * 0.72, cardBaseWidthPx);

      const gapMultiplier = isMobile ? 0.96 : isTablet ? 1.04 : 1.08;
      const sinStep = Math.sin(slotAngleRad);
      const minSafeRadius = sinStep > 0 ? (effectiveCardWidth * gapMultiplier) / sinStep : 620;
      const preferredRadius = isMobile ? Math.max(360, w * 0.96) : isTablet ? 560 : Math.min(760, w * 0.62);
      const radius = Math.max(minSafeRadius, preferredRadius);

      const zPop = isMobile ? 18 : 44;
      const zRecede = isMobile ? 48 : 78;
      const curveFactor = isMobile ? 0.68 : 0.88;
      const activeScale = isMobile ? 1.015 : 1.035;

      for (let i = 0; i < totalSlots; i++) {
        const el = slotRefs.current[i];
        if (!el) continue;

        const relSlot = getSignedRelSlot(i, progress, totalSlots);
        const absSlot = Math.abs(relSlot);
        const opacity = computeOpacity(absSlot);

        if (absSlot >= 2.48 || opacity <= 0.005) {
          el.style.visibility = 'hidden';
          el.style.opacity = '0';
          el.style.filter = 'none';
          el.style.pointerEvents = 'none';
          el.style.zIndex = '1';
          continue;
        }

        const rad = relSlot * slotAngleRad;
        const x = radius * Math.sin(rad);
        const focus = Math.exp(-(absSlot * absSlot) / 0.58);
        const z = -22 + focus * zPop - Math.pow(absSlot, 1.35) * zRecede;
        const rotateY = -relSlot * Math.min(slotAngleDeg * curveFactor, 30);
        const scale =
          activeScale * focus + Math.max(0.72, 0.91 - absSlot * 0.085) * (1 - focus);

        el.style.visibility = 'visible';
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = computeDepthOfFieldFilter(absSlot, isMobile);
        el.style.zIndex = String(Math.round(1000 - absSlot * 100));
        el.style.pointerEvents = absSlot <= 2.1 ? 'auto' : 'none';
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      syncActiveItemFromProgress(progress);
    },
    [cardBaseWidthPx, reducedMotion, slotAngleDeg, slotAngleRad, syncActiveItemFromProgress, totalSlots]
  );

  // Silently wrap continuous progress into [0, totalSlots) at rest so infinite spins never drift
  const normalizeProgressAtRest = useCallback(() => {
    if (totalSlots <= 1) return;
    const p = animRef.current.progress;
    const normalized = ((Math.round(p) % totalSlots) + totalSlots) % totalSlots;
    if (normalized !== p) {
      animRef.current.progress = normalized;
      applyCylinderLayout(normalized);
    }
  }, [applyCylinderLayout, totalSlots]);

  const markUserInteraction = useCallback(() => {
    isUserInteractingRef.current = true;
    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);
    }
    inactivityTimerRef.current = window.setTimeout(() => {
      isUserInteractingRef.current = false;
      inactivityTimerRef.current = null;
    }, 5200);
  }, []);

  const animateToProgress = useCallback(
    (
      targetProgress: number,
      options?: { duration?: number; ease?: string; isUserAction?: boolean }
    ) => {
      if (totalItems <= 1) return;

      if (options?.isUserAction) {
        markUserInteraction();
      }

      if (reducedMotion) {
        const snapped = Math.round(targetProgress);
        const normalized = ((snapped % totalItems) + totalItems) % totalItems;
        animRef.current.progress = normalized;
        lastReportedItemRef.current = normalized;
        setActiveItemIndex(normalized);
        onActiveChange?.(normalized);
        return;
      }

      // Reset tilt on active card before rotating away
      tiltRefs.current.forEach((inner) => {
        if (inner) {
          gsap.to(inner, { rotateX: 0, rotateY: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
        }
      });

      gsap.killTweensOf(animRef.current);
      gsap.to(animRef.current, {
        progress: targetProgress,
        duration: options?.duration ?? 0.78,
        ease: options?.ease ?? 'power3.inOut',
        onUpdate: () => {
          applyCylinderLayout(animRef.current.progress);
        },
        onComplete: () => {
          normalizeProgressAtRest();
        },
      });
    },
    [
      applyCylinderLayout,
      markUserInteraction,
      normalizeProgressAtRest,
      onActiveChange,
      reducedMotion,
      totalItems,
    ]
  );

  const stepBy = useCallback(
    (delta: number, isUserAction = true) => {
      if (totalItems <= 1 || delta === 0) return;
      const base = Math.round(animRef.current.progress);
      animateToProgress(base + delta, {
        duration: Math.abs(delta) > 1 ? 0.92 : 0.76,
        ease: 'power3.inOut',
        isUserAction,
      });
    },
    [animateToProgress, totalItems]
  );

  const selectItemIndex = useCallback(
    (targetItemIdx: number) => {
      if (totalItems <= 1) return;
      let diff = (targetItemIdx - activeItemIndex) % totalItems;
      if (diff > totalItems / 2) diff -= totalItems;
      if (diff < -totalItems / 2) diff += totalItems;
      if (diff !== 0) {
        stepBy(diff, true);
      } else {
        markUserInteraction();
      }
    },
    [activeItemIndex, markUserInteraction, stepBy, totalItems]
  );

  // Measure responsive stage width & position cards immediately before first paint
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = (width: number) => {
      stageWidthRef.current = width;
      applyCylinderLayout(animRef.current.progress);
    };

    updateSize(el.getBoundingClientRect().width || 1120);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateSize(entry.contentRect.width);
      }
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
    };
  }, [applyCylinderLayout]);

  // Automatic rotation: pauses on hover/focus/drag/hidden, resumes cleanly after inactivity
  useEffect(() => {
    if (reducedMotion || totalItems <= 1 || autoPlayMs <= 0) return;

    const id = window.setInterval(() => {
      if (
        document.hidden ||
        isHoveredOrFocusedRef.current ||
        isUserInteractingRef.current ||
        dragStateRef.current?.active
      ) {
        return;
      }
      stepBy(1, false);
    }, autoPlayMs);

    return () => window.clearInterval(id);
  }, [autoPlayMs, reducedMotion, stepBy, totalItems]);

  // Wheel navigation on the 3D stage (smooth continuous scroll + clean center snap)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || totalItems <= 1) return;

    const handleWheel = (e: globalThis.WheelEvent) => {
      if (e.ctrlKey || reducedMotion) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const primaryDelta = absX > absY ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 2) return;

      e.preventDefault();
      e.stopPropagation();

      const pixelDelta =
        e.deltaMode === 1 ? primaryDelta * 32 : e.deltaMode === 2 ? primaryDelta * 260 : primaryDelta;
      const stepDelta = Math.max(-1.4, Math.min(1.4, pixelDelta / 240));

      markUserInteraction();
      const baseTarget = wheelTargetRef.current ?? animRef.current.progress;
      const nextTarget = baseTarget + stepDelta;
      wheelTargetRef.current = nextTarget;

      gsap.killTweensOf(animRef.current);
      gsap.to(animRef.current, {
        progress: nextTarget,
        duration: 0.42,
        ease: 'power2.out',
        onUpdate: () => applyCylinderLayout(animRef.current.progress),
      });

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        wheelSnapTimerRef.current = null;
        wheelTargetRef.current = null;
        const snapped = Math.round(animRef.current.progress);
        animateToProgress(snapped, {
          duration: 0.56,
          ease: 'power3.out',
          isUserAction: true,
        });
      }, 150);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [animateToProgress, applyCylinderLayout, markUserInteraction, reducedMotion, totalItems]);

  // Window pointer tracking for smooth drag/swipe & momentum release without breaking card clicks
  useEffect(() => {
    const onWindowPointerMove = (e: globalThis.PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;

      if (drag.lockedAxis === 'none') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.15) {
          // Vertical scroll gesture on touch device: release drag cleanly
          dragStateRef.current = null;
          return;
        }
        drag.lockedAxis = 'x';
        drag.active = true;
        suppressClickRef.current = true;
        gsap.killTweensOf(animRef.current);
        markUserInteraction();
      }

      if (drag.lockedAxis !== 'x') return;

      const now = performance.now();
      const dt = Math.max(now - drag.lastTime, 8);
      const pxPerSlot = Math.max(180, Math.min(340, stageWidthRef.current * 0.34));
      const stepDelta = -(e.clientX - drag.lastX) / pxPerSlot;
      const instantVelocity = (stepDelta / dt) * 1000;
      drag.velocitySlotsPerSec = drag.velocitySlotsPerSec * 0.55 + instantVelocity * 0.45;
      drag.lastX = e.clientX;
      drag.lastTime = now;

      const nextProgress = drag.startProgress - dx / pxPerSlot;
      animRef.current.progress = nextProgress;
      applyCylinderLayout(nextProgress);
    };

    const onWindowPointerUp = (e: globalThis.PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      const wasDragging = drag.active;
      const velocity = drag.velocitySlotsPerSec;
      dragStateRef.current = null;

      if (!wasDragging) return;

      const momentumThrow = Math.max(-1.6, Math.min(1.6, velocity * 0.22));
      const targetSlot = Math.round(animRef.current.progress + momentumThrow);

      animateToProgress(targetSlot, {
        duration: 0.64,
        ease: 'power3.out',
        isUserAction: true,
      });

      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
        suppressClickTimerRef.current = null;
      }, 90);
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);

    return () => {
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
    };
  }, [animateToProgress, applyCylinderLayout, markUserInteraction]);

  // Global cleanup on unmount (kill GSAP tweens & pending timers to avoid memory leaks)
  useEffect(() => {
    const animObj = animRef.current;
    const tilts = tiltRefs.current;
    return () => {
      gsap.killTweensOf(animObj);
      tilts.forEach((el) => {
        if (el) gsap.killTweensOf(el);
      });
      if (inactivityTimerRef.current !== null) window.clearTimeout(inactivityTimerRef.current);
      if (wheelSnapTimerRef.current !== null) window.clearTimeout(wheelSnapTimerRef.current);
      if (suppressClickTimerRef.current !== null) window.clearTimeout(suppressClickTimerRef.current);
    };
  }, []);

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || totalItems <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    dragStateRef.current = {
      active: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocitySlotsPerSec: 0,
      startProgress: animRef.current.progress,
      lockedAxis: 'none',
    };
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (totalItems <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectItemIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectItemIndex(totalItems - 1);
    }
  };

  const handleActiveMouseMove = (e: MouseEvent<HTMLDivElement>, slotIdx: number) => {
    if (
      reducedMotion ||
      stageWidthRef.current < 640 ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const inner = tiltRefs.current[slotIdx];
    if (!inner) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(inner, {
      rotateX: Number((-ny * 3.2).toFixed(2)),
      rotateY: Number((nx * 4.2).toFixed(2)),
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleActiveMouseLeave = (slotIdx: number) => {
    const inner = tiltRefs.current[slotIdx];
    if (!inner) return;
    gsap.to(inner, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        isHoveredOrFocusedRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredOrFocusedRef.current = false;
      }}
      onFocusCapture={() => {
        isHoveredOrFocusedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          isHoveredOrFocusedRef.current = false;
        }
      }}
      className="relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-2xl"
    >
      {/* 3D Cylindrical Perspective Stage */}
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        className={`gvx-carousel-stage relative w-full ${stageHeightClass} flex items-center justify-center overflow-x-clip select-none touch-pan-y cursor-grab active:cursor-grabbing`}
        style={{
          perspective: '1320px',
          perspectiveOrigin: '50% 48%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle GVX Tech electric blue & violet atmospheric floor glow (zero-blur CSS gradients) */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[82%] max-w-[780px] h-24 rounded-full opacity-35 dark:opacity-55 bg-radial from-[#7C3AED]/28 via-[#168BFF]/14 to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58%] max-w-[560px] h-64 rounded-full opacity-25 dark:opacity-35 bg-radial from-[#168BFF]/22 via-[#7C3AED]/12 to-transparent"
        />

        {reducedMotion ? (
          /* Reduced-motion flat accessible switcher */
          <div className="relative w-full h-full flex items-center justify-center">
            {items.map((item, idx) => {
              let offset = (idx - activeItemIndex) % totalItems;
              if (offset > totalItems / 2) offset -= totalItems;
              if (offset < -totalItems / 2) offset += totalItems;
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;
              return (
                <div
                  key={getKey(item)}
                  aria-hidden={!isActive}
                  onClickCapture={(e) => {
                    if (!isActive) {
                      e.stopPropagation();
                      e.preventDefault();
                      selectItemIndex(idx);
                    }
                  }}
                  className={`absolute ${cardWidthClass} transition-opacity duration-150 ${
                    isActive ? 'cursor-default' : 'cursor-pointer'
                  }`}
                  style={{
                    zIndex: 30 - absOffset * 5,
                    opacity: absOffset > 1 ? 0 : isActive ? 1 : 0.7,
                    transform: `translate3d(${offset * 330}px, 0, 0) scale(${isActive ? 1 : 0.9})`,
                    pointerEvents: absOffset > 1 ? 'none' : 'auto',
                  }}
                >
                  {renderCard(item, { isActive, index: idx })}
                </div>
              );
            })}
          </div>
        ) : (
          /* True 3D Concave Cylindrical Slot Orbit */
          Array.from({ length: totalSlots }, (_, slotIdx) => {
            const itemIdx = slotIdx % totalItems;
            const item = items[itemIdx];
            const currentRel = getSignedRelSlot(slotIdx, animRef.current.progress, totalSlots);
            const isActive = Math.round(currentRel) === 0;

            return (
              <div
                key={`slot-${slotIdx}-${getKey(item)}`}
                ref={(el) => {
                  slotRefs.current[slotIdx] = el;
                }}
                aria-hidden={!isActive}
                onMouseMove={(e) => {
                  if (isActive) handleActiveMouseMove(e, slotIdx);
                }}
                onMouseLeave={() => {
                  if (isActive) handleActiveMouseLeave(slotIdx);
                }}
                onClickCapture={(e) => {
                  if (suppressClickRef.current) {
                    e.stopPropagation();
                    e.preventDefault();
                    return;
                  }
                  const liveRel = getSignedRelSlot(slotIdx, animRef.current.progress, totalSlots);
                  if (Math.abs(liveRel) >= 0.35) {
                    e.stopPropagation();
                    e.preventDefault();
                    animateToProgress(Math.round(animRef.current.progress + liveRel), {
                      duration: 0.78,
                      ease: 'power3.inOut',
                      isUserAction: true,
                    });
                  }
                }}
                className={`absolute ${cardWidthClass} will-change-[transform,opacity] ${
                  isActive ? 'cursor-default' : 'cursor-pointer'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  ref={(el) => {
                    tiltRefs.current[slotIdx] = el;
                  }}
                  className="relative rounded-2xl"
                  style={{
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {renderCard(item, { isActive, index: itemIdx })}

                  {/* Subtle top & bottom electric blue + violet glass specular rim */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-px inset-x-6 h-[1.5px] rounded-full transition-opacity duration-500 ${
                      isActive ? 'opacity-90' : 'opacity-20'
                    } bg-gradient-to-r from-transparent via-[#A78BFA]/70 dark:via-[#C4B5FD]/80 to-transparent`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-px inset-x-4 h-[2px] rounded-full transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-30'
                    } bg-gradient-to-r from-transparent via-[#168BFF] to-[#7C3AED]/70 shadow-[0_2px_14px_rgba(22,139,255,0.45)] dark:shadow-[0_2px_18px_rgba(22,139,255,0.75)]`}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Editorial Carousel Controls */}
      {totalItems > 1 && (
        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-5 px-2">
          <button
            type="button"
            onClick={() => stepBy(-1, true)}
            aria-label="Previous card"
            className="inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 rounded-full border border-[#DCE2EC] dark:border-white/15 bg-white/90 dark:bg-[#0B0F19]/90 text-[#090B10] dark:text-white hover:border-[#168BFF] dark:hover:border-[#168BFF] hover:text-[#0958D9] dark:hover:text-[#60A5FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] shrink-0"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>

          <div
            className="flex flex-wrap items-center justify-center gap-0.5 sm:gap-1"
            role="tablist"
            aria-label="Select slide"
          >
            {items.map((item, idx) => {
              const active = idx === activeItemIndex;
              return (
                <button
                  key={getKey(item)}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show card ${idx + 1} of ${totalItems}`}
                  onClick={() => selectItemIndex(idx)}
                  className="inline-flex items-center justify-center py-3 px-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-full"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-5 sm:w-7 bg-gradient-to-r from-[#168BFF] to-[#7C3AED]'
                        : 'w-1.5 sm:w-2 bg-[#CBD5E1] dark:bg-[#242D3F] hover:bg-[#94A3B8] dark:hover:bg-[#475569]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs font-medium text-[#3F4856] dark:text-[#CBD5E1] tabular-nums min-w-[44px] text-center whitespace-nowrap">
            {String(activeItemIndex + 1).padStart(2, '0')} / {String(totalItems).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => stepBy(1, true)}
            aria-label="Next card"
            className="inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 rounded-full border border-[#DCE2EC] dark:border-white/15 bg-white/90 dark:bg-[#0B0F19]/90 text-[#090B10] dark:text-white hover:border-[#168BFF] dark:hover:border-[#168BFF] hover:text-[#0958D9] dark:hover:text-[#60A5FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] shrink-0"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </div>
  );
}
