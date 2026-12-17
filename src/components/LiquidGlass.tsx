import React, { useEffect, useRef, useState } from 'react';
import {
  usePrefersReducedMotion,
  useSupportsFinePointer,
} from '../hooks/useLiquidMotion';

export type GlassVariant =
  | 'regular'
  | 'clear'
  | 'clear-dark'
  | 'interactive'
  | 'elevated'
  | 'active';

interface LiquidGlassSurfaceProps {
  variant?: GlassVariant;
  tilt?: boolean;
  specular?: boolean;
  className?: string;
  children: React.ReactNode;
  as?: 'div' | 'article' | 'section' | 'aside';
  id?: string;
}

const VARIANT_CLASS: Record<GlassVariant, string> = {
  regular: 'lg-regular',
  clear: 'lg-clear',
  'clear-dark': 'lg-clear-dark',
  interactive: 'lg-interactive',
  elevated: 'lg-elevated',
  active: 'lg-active',
};

export const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps> = ({
  variant = 'regular',
  tilt = false,
  specular = true,
  className = '',
  children,
  as: Component = 'div',
  id,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useSupportsFinePointer();

  const canAnimatePointer = !reducedMotion && finePointer;

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canAnimatePointer || !containerRef.current) return;
    if (e.pointerType !== 'mouse') return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const px = Math.max(0, Math.min(1, x / rect.width));
      const py = Math.max(0, Math.min(1, y / rect.height));

      el.style.setProperty('--lg-mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--lg-my', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--lg-glow-opacity', '1');
      el.style.setProperty('--lg-rim-opacity', '0.85');

      if (tilt) {
        const rotateY = (px - 0.5) * 5.2;
        const rotateX = (0.5 - py) * 5.2;
        el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0)`;
      }
    });
  };

  const handlePointerLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--lg-glow-opacity', '0');
    el.style.setProperty('--lg-rim-opacity', '0.35');
    if (tilt) {
      el.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  return (
    <Component
      ref={containerRef as React.Ref<HTMLDivElement>}
      id={id}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`lg-surface ${VARIANT_CLASS[variant]} ${className}`}
    >
      {specular && (
        <>
          <span aria-hidden="true" className="lg-specular-layer" />
          <span aria-hidden="true" className="lg-specular-rim" />
        </>
      )}
      {children}
    </Component>
  );
};

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  strength = 0.22,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  ...props
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number>(0);
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useSupportsFinePointer();

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(e);
    if (reducedMotion || !finePointer || e.pointerType !== 'mouse') return;
    const el = btnRef.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      const target = btnRef.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const dx = (clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (clientY - (rect.top + rect.height / 2)) * strength;
      const clampedX = Math.max(-6, Math.min(6, dx));
      const clampedY = Math.max(-4, Math.min(4, dy));
      target.style.transform = `translate3d(${clampedX.toFixed(
        2
      )}px, ${clampedY.toFixed(2)}px, 0)`;
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e);
    const el = btnRef.current;
    if (!el) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  const handleDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (reducedMotion || !btnRef.current) return;
    btnRef.current.style.transform = 'scale(0.97)';
  };

  const handleUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerUp?.(e);
    if (reducedMotion || !btnRef.current) return;
    btnRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <button
      ref={btnRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      className={`transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface RevealOnScrollProps {
  delayMs?: number;
  className?: string;
  children: React.ReactNode;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  delayMs = 0,
  className = '',
  children,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: reducedMotion ? '0ms' : `${delayMs}ms`,
      }}
      className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible || reducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </div>
  );
};
