"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const SIZES: Record<"sm" | "lg", number> = { sm: 44, lg: 220 };

export default function LogoMark({ variant = "lg" }: { variant?: "sm" | "lg" }) {
  const size = SIZES[variant];
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [drawn, setDrawn] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Gate on `mounted` so the first client render always matches the
  // server-rendered (motion-enabled) markup, avoiding a hydration mismatch.
  const skipDraw = mounted && !!prefersReducedMotion;
  const showFill = skipDraw || drawn;

  return (
    <div ref={ref} className="relative shrink-0" style={{ width: size, height: size }}>
      {!skipDraw && (
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <motion.path
            d="M100 18c-34 0-83 22-83 84 0 55 46 80 83 80s83-25 83-80c0-62-49-84-83-84Z"
            fill="none"
            stroke="#8A4B36"
            strokeWidth={3}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
          />
          <motion.path
            d="M100 42c-6 34-6 92 0 130M100 42c-24 22-38 55-42 95M100 42c24 22 38 55 42 95"
            fill="none"
            stroke="#8A4B36"
            strokeWidth={1.3}
            strokeLinecap="round"
            opacity={0.65}
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1], delay: 0.5 }}
            onAnimationComplete={() => setDrawn(true)}
          />
        </svg>
      )}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: showFill ? 1 : 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <Image
          src="/images/logo.webp"
          alt="Benne Bros"
          fill
          sizes={`${size}px`}
          className="object-contain"
          priority={variant === "lg"}
        />
      </motion.div>
    </div>
  );
}
