import type { MouseEvent } from 'react';

export function handleCardPointerMove(e: MouseEvent<HTMLElement>) {
  if (
    typeof window !== 'undefined' &&
    (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    return;
  }
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  el.style.setProperty('--mouse-x', `${x}px`);
  el.style.setProperty('--mouse-y', `${y}px`);

  const nx = (x / rect.width - 0.5) * 2;
  const ny = (y / rect.height - 0.5) * 2;
  el.style.setProperty('--tilt-x', `${(-ny * 3.2).toFixed(2)}deg`);
  el.style.setProperty('--tilt-y', `${(nx * 3.6).toFixed(2)}deg`);
}

export function handleCardPointerLeave(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty('--tilt-x', '0deg');
  el.style.setProperty('--tilt-y', '0deg');
}
