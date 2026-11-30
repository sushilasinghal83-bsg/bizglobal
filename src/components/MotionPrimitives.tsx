import { type MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';

export const EASE_LUX = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_SMOOTH = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
} as const;

export const VIEWPORT_REPEAT = {
  once: false,
  amount: 'some',
} as const;

export const VIEWPORT_REPEAT_TALL = {
  once: false,
  amount: 'some',
} as const;

/**
 * Ultra-thin champagne-gold scroll progress bar fixed to the bottom of the sticky header.
 * Strictly GPU-accelerated using transform: scaleX.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#C9A45C] via-[#E5C987] to-[#C9A45C]"
    />
  );
}

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  distance?: number;
  once?: boolean;
  className?: string;
}

/**
 * Viewport-triggered smooth and snappy reveal primitive.
 * Replays on every viewport entry by default; pass `once` for dense tables or interactive forms.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.4,
  direction = 'up',
  distance = 16,
  once = false,
  className = '',
  ...rest
}: RevealProps) {
  const getInitial = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: distance };
      case 'down':
        return { opacity: 0, y: -distance };
      case 'left':
        return { opacity: 0, x: distance };
      case 'right':
        return { opacity: 0, x: -distance };
      case 'scale':
        return { opacity: 0, scale: 0.96 };
      case 'none':
        return { opacity: 0 };
    }
  };

  const getTarget = () => {
    switch (direction) {
      case 'up':
      case 'down':
        return { opacity: 1, y: 0 };
      case 'left':
      case 'right':
        return { opacity: 1, x: 0 };
      case 'scale':
        return { opacity: 1, scale: 1 };
      case 'none':
        return { opacity: 1 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={getTarget()}
      viewport={once ? VIEWPORT_ONCE : VIEWPORT_REPEAT}
      transition={{ duration, delay, ease: EASE_LUX }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  once?: boolean;
  className?: string;
}

export function StaggerContainer({
  children,
  staggerDelay = 0.045,
  delayChildren = 0.02,
  once = false,
  className = '',
  ...rest
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={once ? VIEWPORT_ONCE : VIEWPORT_REPEAT_TALL}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}

export function StaggerItem({
  children,
  className = '',
  yOffset = 14,
  ...rest
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: EASE_LUX },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  hoverLift?: number;
}

/**
 * Interactive card with cursor-tracking champagne-gold sheen and gentle spring lift.
 * Uses CSS custom properties updated directly on the DOM node to avoid React re-renders.
 */
export function SpotlightCard({
  children,
  className = '',
  hoverLift = -4,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <motion.div
      whileHover={hoverLift !== 0 ? { y: hoverLift } : undefined}
      transition={SPRING_SMOOTH}
      onMouseMove={handleMouseMove}
      className={`bsg-spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface GoldDividerLineProps {
  className?: string;
  origin?: 'left' | 'center';
  delay?: number;
}

/**
 * Self-drawing architectural champagne-gold hairline that sweeps in on every viewport entry.
 */
export function GoldDividerLine({
  className = '',
  origin = 'left',
  delay = 0.06,
}: GoldDividerLineProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_REPEAT}
      transition={{ duration: 0.55, delay, ease: EASE_LUX }}
      className={`pointer-events-none h-px ${
        origin === 'center' ? 'origin-center' : 'origin-left'
      } bg-gradient-to-r from-[#C9A45C]/80 via-[#E5C987] to-transparent ${className}`}
    />
  );
}

/**
 * Floating back-to-top button with live circular SVG reading progress ring.
 * Appears smoothly after scrolling past the hero.
 */
export function ScrollToTopButton() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 480;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          key="scroll-to-top"
          initial={{ opacity: 0, y: 18, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.85 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.92 }}
          transition={SPRING_SNAPPY}
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          title="Back to top"
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#0B1D33]/92 dark:bg-[#102B49]/95 text-[#E5C987] border border-[#C9A45C]/45 shadow-[0_10px_28px_-8px_rgba(11,29,51,0.5)] backdrop-blur-md grid place-items-center hover:border-[#E5C987] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          >
            <circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="rgba(201, 164, 92, 0.2)"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="#E5C987"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  once?: boolean;
}

/**
 * Smooth count-up counter triggered when entering the viewport.
 */
export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 800,
  once = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once, amount: 0.3 });
  const [value, setValue] = useState<number>(target);

  useEffect(() => {
    if (!isInView) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.max(Math.min(1, target), Math.round(eased * target)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

