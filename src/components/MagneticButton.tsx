import { useEffect, useRef, type ReactNode, type MouseEvent } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

function sanitizeButtonHref(rawHref?: string): string | undefined {
  if (!rawHref) return undefined;
  const trimmed = rawHref.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('//')) return undefined;
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed, 'https://gvxtech.com');
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    ) {
      return trimmed;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const posRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scheduleAnim = () => {
    if (rafRef.current !== null) return;
    let lastTime = performance.now();
    const step = (now: number) => {
      const el = elRef.current;
      const p = posRef.current;
      if (!el) {
        rafRef.current = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const alpha = 1 - Math.exp(-14 * dt);
      p.x += (p.tx - p.x) * alpha;
      p.y += (p.ty - p.y) * alpha;
      el.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;

      if (Math.abs(p.tx - p.x) > 0.04 || Math.abs(p.ty - p.y) > 0.04) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        p.x = p.tx;
        p.y = p.ty;
        el.style.transform =
          p.x === 0 && p.y === 0 ? '' : `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = elRef.current;
    if (!el || disabled) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    posRef.current.tx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    posRef.current.ty = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    scheduleAnim();
  };

  const handleMouseLeave = () => {
    posRef.current.tx = 0;
    posRef.current.ty = 0;
    scheduleAnim();
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 font-medium rounded-lg transition-[background-color,border-color,color,box-shadow] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090B10]';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#1677FF] text-white hover:bg-[#0958D9] shadow-[0_1px_2px_rgba(16,17,20,0.08)]'
      : 'bg-white/97 dark:bg-[#0B0E16]/97 text-[#090B10] dark:text-white border border-[#DCE2EC] dark:border-[#242D3F] hover:border-[#090B10]/35 dark:hover:border-[#60A5FA]/60 hover:bg-[#F5F7FA] dark:hover:bg-[#151C2C]';

  const sizeStyles =
    size === 'sm' ? 'px-4 py-2 text-xs min-h-[44px] lg:min-h-[38px]' : 'px-6 py-3 text-sm min-h-[46px]';

  const combined = `${baseStyles} ${variantStyles} ${sizeStyles} ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'} ${className}`;
  const safeHref = sanitizeButtonHref(href);

  if (safeHref) {
    const isExternal = /^https?:\/\//i.test(safeHref);
    return (
      <a
        ref={elRef}
        href={safeHref}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      disabled={disabled}
      aria-label={ariaLabel}
      className={combined}
    >
      {children}
    </button>
  );
}
