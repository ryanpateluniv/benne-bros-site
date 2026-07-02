"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import RevealHeading from "./RevealHeading";
import SectionDivider from "./SectionDivider";

const GALLERY_IMAGES = [
  {
    src: "/images/door-pic.webp",
    alt: "Benne Bros storefront lit up at night, with the Butter Batter Brotherhood signage glowing above the door",
  },
  {
    src: "/images/coaster.webp",
    alt: "Benne Bros branded cork coaster on a wooden table",
  },
  {
    src: "/images/mirror.webp",
    alt: "A neon-lit “Friends Cook Magic” mirror inside Benne Bros",
  },
];

function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      className="relative h-full w-full"
      initial={{ scale: 1 }}
      whileInView={{ scale: prefersReducedMotion ? 1 : 1.06 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 2.4, ease: "easeOut" }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover"
      />
    </motion.div>
  );
}

export default function TheExperience() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [rowWidth, setRowWidth] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const applyDesktop = () => setIsDesktop(mq.matches);
    applyDesktop();
    mq.addEventListener("change", applyDesktop);

    const measure = () => {
      setViewportWidth(window.innerWidth);
      if (rowRef.current) setRowWidth(rowRef.current.scrollWidth);
    };
    measure();
    window.addEventListener("resize", measure);

    return () => {
      mq.removeEventListener("change", applyDesktop);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Scroll distance is derived from the row's actual measured width
  // (image count × slide width, which itself scales with viewport width)
  // rather than a fixed arbitrary value, so the reveal never runs dry.
  const usePin = isDesktop && !prefersReducedMotion && rowWidth > 0;

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });

  // The row starts fully off-screen to the right (x = viewport width) and
  // travels left by its own full width, ending flush with the right edge.
  const xPx = useTransform(scrollYProgress, (v) => {
    if (!usePin) return "0px";
    const start = viewportWidth;
    const end = viewportWidth - rowWidth;
    return `${start + (end - start) * v}px`;
  });

  const pinHeight = usePin ? `calc(100vh + ${rowWidth}px)` : undefined;

  return (
    <section ref={pinRef} className="relative" style={{ height: pinHeight }}>
      <div
        className={
          usePin
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
            : ""
        }
      >
        <div className="py-20 md:py-32 lg:py-0">
          <SectionDivider />
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="max-w-xl">
              <span className="font-headline text-xl font-semibold uppercase tracking-[0.14em] text-forest">
                The Experience
              </span>
              <RevealHeading
                as="h2"
                className="mt-3 font-headline text-4xl font-semibold text-primary sm:text-5xl"
              >
                Built To Linger In
              </RevealHeading>
              <p className="mt-4 max-w-lg font-body text-base leading-relaxed text-[#2A1810]/75 md:text-lg">
                Cane lights, hanging green, low wood tables — this isn&rsquo;t
                a quick-bite counter. It&rsquo;s the kind of place you sit for
                one plate and stay for three.
              </p>
            </div>
          </div>

          <div className="mt-10 md:mt-14 lg:mt-16">
            <motion.div
              ref={rowRef}
              style={usePin ? { x: xPx } : undefined}
              className={
                usePin
                  ? "flex gap-6 will-change-transform"
                  : isDesktop
                    ? "no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:px-8"
                    : "flex flex-col gap-5 px-5 md:px-8"
              }
            >
              {GALLERY_IMAGES.map((img) => (
                <div
                  key={img.src}
                  className={
                    usePin || isDesktop
                      ? "aspect-[3/4] h-[62vh] w-auto shrink-0 snap-center overflow-hidden rounded-2xl shadow-warm"
                      : "aspect-[4/5] w-full shrink-0 snap-center overflow-hidden rounded-2xl shadow-warm"
                  }
                >
                  <GalleryImage src={img.src} alt={img.alt} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
