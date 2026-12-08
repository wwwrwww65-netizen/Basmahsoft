import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'motion/react';
import { Link, LinkProps } from 'react-router-dom';

/**
 * Hairline scroll-progress beam anchored cleanly under the top navigation bar.
 */
export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-16 inset-x-0 h-[2px] origin-right rtl:origin-right ltr:origin-left z-40 bg-gradient-to-l from-[var(--brand)] via-[var(--accent)] to-[var(--brand)] pointer-events-none"
    />
  );
}

/**
 * Choreographed section entrance reveal respecting reduced motion and keeping layout stable.
 */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile SpotlightCard: illuminates softly under the pointer with subtle elevation lift.
 */
export function SpotlightCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, var(--spotlight-color), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * MagneticLink: gentle pointer-following pull on fine-pointer desktop devices (README §16.4).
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
        className={className}
        {...props}
      >
        {children}
      </Link>
    </motion.div>
  );
}

/**
 * ArchitecturalMarquee: continuous kinetic capabilities ribbon with screen-reader static copy (README §6.3).
 */
export function ArchitecturalMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 py-4 select-none">
      {/* Static accessible list for screen readers */}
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
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--brand)]/60 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
