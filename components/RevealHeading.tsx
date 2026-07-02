"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ElementType, ReactNode } from "react";

export default function RevealHeading({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Gate on `mounted` so the first client render always matches the
  // server-rendered (motion-enabled) markup, avoiding a hydration mismatch.
  if (mounted && prefersReducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay }}
      className="inline-block"
    >
      <Tag className={className}>{children}</Tag>
    </motion.div>
  );
}
