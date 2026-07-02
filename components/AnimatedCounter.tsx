"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

function DosaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4} className={className} aria-hidden="true">
      <path d="M50 12c22 0 38 15 38 38S72 88 50 88c-4 0-7-3-7-7 0-9 8-13 8-27 0-16-11-23-11-33 0-6 4-9 10-9Z" />
    </svg>
  );
}

function IdliIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4} className={className} aria-hidden="true">
      <ellipse cx="50" cy="28" rx="24" ry="13" />
      <ellipse cx="50" cy="52" rx="24" ry="13" />
      <ellipse cx="50" cy="76" rx="24" ry="12" />
    </svg>
  );
}

function TumblerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4} className={className} aria-hidden="true">
      <path d="M37 16h26l-4.5 48a8.5 8.5 0 01-8.5 7.7h0a8.5 8.5 0 01-8.5-7.7L37 16Z" />
      <ellipse cx="50" cy="80" rx="23" ry="6" />
    </svg>
  );
}

const ORNAMENTS = [
  { Icon: DosaIcon, className: "-left-9 -top-9 h-24 w-24 sm:-left-12 sm:-top-10 sm:h-32 sm:w-32", duration: 46, direction: 1 as const },
  { Icon: IdliIcon, className: "-right-7 -top-5 h-16 w-16 sm:-right-9 sm:h-20 sm:w-20", duration: 60, direction: -1 as const },
  { Icon: TumblerIcon, className: "-bottom-9 -right-4 h-20 w-20 sm:-bottom-11 sm:-right-6 sm:h-24 sm:w-24", duration: 70, direction: 1 as const },
];

export default function AnimatedCounter({
  target,
  label,
}: {
  target: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 32, stiffness: 55, mass: 1 });

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }
    motionValue.set(target);
  }, [inView, prefersReducedMotion, motionValue, target]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => setDisplay(Math.round(v)));
    return unsub;
  }, [spring]);

  return (
    <div ref={ref} className="relative inline-block px-6 py-4">
      {ORNAMENTS.map(({ Icon, className, duration, direction }, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute text-primary/[0.18] blur-[0.5px] ${className}`}
          animate={prefersReducedMotion ? undefined : { rotate: 360 * direction }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration, repeat: Infinity, ease: "linear" }
          }
        >
          <Icon className="h-full w-full" />
        </motion.div>
      ))}
      <div className="relative z-10">
        <span className="font-headline text-6xl font-semibold tabular-nums text-primary md:text-7xl">
          {display.toLocaleString("en-IN")}
        </span>
        <p className="mt-2 font-body text-sm uppercase tracking-[0.15em] text-accent/80">
          {label}
        </p>
      </div>
    </div>
  );
}
