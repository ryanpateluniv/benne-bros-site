"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import LogoMark from "./LogoMark";
import { WHATSAPP_URL, MAPS_URL } from "@/lib/constants";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-dish"
    >
      {/* Plain CSS background-image (not next/image) for the hero photo —
          this layer must render with zero dependency on any image
          optimization pipeline, since that's the one thing that varies
          across hosting environments. */}
      <motion.div
        role="img"
        aria-label="Benne Bros café interior — Butter Batter Brotherhood signage with cane pendant lights and hanging greenery"
        style={{
          y: prefersReducedMotion ? "0%" : y,
          backgroundImage: "url('/images/hero-spread.webp')",
          backgroundPosition: "28% 38%",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
        className="absolute inset-0 scale-[1.12] bg-dish"
      >
        {/* Light warm-brown tint only — the base photo already carries good ambient light */}
        <div
          className="absolute inset-0 bg-primary/[0.09]"
          style={{ mixBlendMode: "multiply" }}
        />
      </motion.div>

      <div className="relative z-10 flex h-full items-end px-5 pb-10 sm:items-center sm:pb-0 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="w-full max-w-lg rounded-3xl bg-background p-6 shadow-warm sm:max-w-xl sm:p-9 md:mb-10"
        >
          <LogoMark variant="lg" />

          <h1 className="mt-5 font-headline text-4xl font-semibold leading-[1.05] text-primary sm:text-5xl md:text-6xl">
            Benne Bros
          </h1>
          <p className="mt-1 font-accent text-3xl leading-none text-accent sm:text-4xl">
            Butter Batter Brotherhood
          </p>

          <p className="mt-5 max-w-md font-body text-base leading-relaxed text-[#2A1810]/85 sm:text-lg">
            Karnataka&rsquo;s benne dosa, done the way it&rsquo;s meant to be —
            hand-pressed, ghee-drenched, table by table. Goregaon West.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3.5 font-body text-sm font-medium text-background shadow-warm-sm transition-transform duration-300 hover:scale-105 sm:text-base"
            >
              Order on WhatsApp
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-primary/50 px-6 py-3 font-body text-sm font-medium text-primary transition-colors duration-300 hover:border-primary hover:bg-primary/10 sm:text-base"
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
