import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { Link, LinkProps } from 'react-router-dom';

/**
 * Hairline glowing scroll-progress beam anchored cleanly under the top navigation bar.
 */
export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-16 inset-x-0 h-[2.5px] origin-right rtl:origin-right ltr:origin-left z-40 bg-gradient-to-l from-[var(--brand)] via-[var(--accent)] to-[var(--indigo)] shadow-[0_0_12px_var(--brand)] pointer-events-none"
    />
  );
}

/**
 * Animated horizontal laser-beam section divider separating major narrative chapters.
 */
export function GlowingSectionDivider() {
  return (
    <div aria-hidden="true" className="relative h-px w-full overflow-hidden bg-[var(--border-hairline)]">
      <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[var(--brand)] to-transparent animate-beam-scan opacity-85" />
    </div>
  );
}

/**
 * Choreographed section entrance reveal respecting reduced motion and keeping layout stable.
 */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Precision Engineering SpotlightCard:
 * Sculpted frosted glass container with mouse-tracking radial illumination,
 * luminous edge sweep, and compositor-safe perspective micro-tilt (no preserve-3d clipping bug).
 */
export function SpotlightCard({
  children,
  className = '',
  enableTilt = true,
}: {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [2.8, -2.8]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-2.8, 2.8]), { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y, active: true });
    if (enableTilt && typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
      mx.set(x / rect.width - 0.5);
      my.set(y / rect.height - 0.5);
    }
  };

  const handleMouseLeave = () => {
    setCoords((c) => ({ ...c, active: false }));
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={enableTilt ? { rotateX, rotateY } : undefined}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden glass-panel ${className}`}
      >
        {/* Dynamic luminous border highlight following pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, var(--border-glow), transparent 62%)`,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '1.5px',
          }}
        />

        {/* Soft interior spotlight aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, var(--spotlight-color), transparent 65%)`,
          }}
        />

        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/**
 * MagneticLink: tactile pointer-following pull + light shimmer on fine-pointer devices.
 */
export function MagneticLink({
  children,
  className = '',
  ...props
}: LinkProps & { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.16);
    y.set(dy * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: springX, y: springY }} className="inline-block">
      <Link
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`btn-shimmer ${className}`}
        {...props}
      >
        {children}
      </Link>
    </motion.div>
  );
}

/**
 * ArchitecturalMarquee: frosted glass kinetic capabilities ribbon with screen-reader static copy.
 */
export function ArchitecturalMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-[var(--border-hairline)] glass-panel-strong py-4 select-none">
      <span className="sr-only">{items.join(' - ')}</span>

      <div
        aria-hidden="true"
        className="flex w-max gap-10 animate-marquee hover:[animation-play-state:paused]"
        dir="ltr"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="text-sm sm:text-base font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
              {label}
            </span>
            <span className="w-2 h-2 rotate-45 bg-gradient-to-tr from-[var(--brand)] to-[var(--accent)] shrink-0 shadow-[0_0_8px_var(--brand)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
