import { useRef, useEffect, useState, type ReactNode, type CSSProperties } from 'react';

/* ============================================================================
 * 1. SpotlightCard: Zero-rerender GPU cursor spotlight + specular border + optional 3D tilt
 * ============================================================================ */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  enableTilt?: boolean;
  maxTilt?: number;
  as?: 'div' | 'article';
}

export function SpotlightCard({
  children,
  className = '',
  style,
  enableTilt = false,
  maxTilt = 4,
  as: Tag = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
      el.style.setProperty('--spot-opacity', '1');

      if (enableTilt && window.innerWidth > 860) {
        const normX = (x / Math.max(rect.width, 1)) - 0.5;
        const normY = (y / Math.max(rect.height, 1)) - 0.5;
        const rotY = normX * maxTilt * 2;
        const rotX = -normY * maxTilt * 2;
        el.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
      }
    });
  };

  const handleMouseLeave = () => {
    cancelAnimationFrame(rafRef.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (enableTilt) {
      el.style.transform = '';
    }
  };

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-surface ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}

/* ============================================================================
 * 2. ScrollReveal: Optical blur + directional spring entrance on scroll
 * ============================================================================ */
interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function ScrollReveal({ children, delay = 0, className = '', yOffset = 28 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`scroll-reveal-unit ${visible ? 'is-visible' : ''} ${className}`}
      style={
        {
          '--reveal-delay': `${delay}ms`,
          '--reveal-y': `${yOffset}px`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

/* ============================================================================
 * 3. MagneticWrap: Tactile cursor attraction for primary Hero CTAs
 * ============================================================================ */
interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticWrap({ children, strength = 0.22, className = '' }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth <= 768) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`magnetic-wrap ${className}`}
    >
      {children}
    </div>
  );
}

/* ============================================================================
 * 4. TextScrambleRole: Technical cipher morphing between engineering specialties
 * ============================================================================ */
interface TextScrambleRoleProps {
  phrases: string[];
  intervalMs?: number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_<>#%';

export function TextScrambleRole({ phrases, intervalMs = 3400 }: TextScrambleRoleProps) {
  const [display, setDisplay] = useState(() => phrases[0] || '');
  const indexRef = useRef(0);

  useEffect(() => {
    if (phrases.length <= 1) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animFrame = 0;
    const timer = window.setInterval(() => {
      indexRef.current = (indexRef.current + 1) % phrases.length;
      const nextText = phrases[indexRef.current];

      if (prefersReduced) {
        setDisplay(nextText);
        return;
      }

      let frame = 0;
      const totalFrames = 20;
      cancelAnimationFrame(animFrame);

      const step = () => {
        frame++;
        const progress = frame / totalFrames;
        const revealCount = Math.floor(progress * nextText.length);
        let out = '';

        for (let i = 0; i < nextText.length; i++) {
          const ch = nextText[i];
          if (ch === ' ' || ch === '·' || ch === '&' || ch === '/') {
            out += ch;
          } else if (i < revealCount) {
            out += ch;
          } else {
            out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }

        setDisplay(out);
        if (frame < totalFrames) {
          animFrame = requestAnimationFrame(step);
        } else {
          setDisplay(nextText);
        }
      };

      animFrame = requestAnimationFrame(step);
    }, intervalMs);

    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(animFrame);
    };
  }, [phrases, intervalMs]);

  return <span className="scramble-role-text">{display}</span>;
}

/* ============================================================================
 * 5. AnimatedCounter: Smooth eased count-up when visible in viewport
 * ============================================================================ */
interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({ target, prefix = '', suffix = '', durationMs = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? target
      : 0
  );
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();

          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / durationMs);
            // easeOutQuart
            const eased = 1 - Math.pow(1 - t, 4);
            setVal(Math.round(eased * target));
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              setVal(target);
            }
          };

          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}
