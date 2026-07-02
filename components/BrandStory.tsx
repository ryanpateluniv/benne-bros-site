"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RevealHeading from "./RevealHeading";
import AnimatedCounter from "./AnimatedCounter";
import SectionDivider from "./SectionDivider";

export default function BrandStory() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <SectionDivider />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="md:col-span-6 lg:col-span-5">
          <span className="font-headline text-xl font-semibold uppercase tracking-[0.14em] text-forest">
            Our Story
          </span>
          <RevealHeading
            as="h2"
            className="mt-3 font-headline text-4xl font-semibold leading-tight text-primary sm:text-5xl"
          >
            Four Brothers.
            <br /> One Dream.
          </RevealHeading>
          <p className="mt-4 font-headline text-xl italic text-accent/90">
            A South Indian café we&rsquo;ve always imagined.
          </p>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-[#2A1810]/80 md:text-lg">
            From our love for benne — a simple, soulful South Indian staple —
            came the name. Benne, that&rsquo;s where it begins. Bros, because
            we do it together. That&rsquo;s how Benne Bros brews.
          </p>

          <div className="mt-10">
            <AnimatedCounter target={1023} label="Dosas served in 5 days" />
          </div>
        </div>

        <div className="relative md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative -mr-5 aspect-[4/5] overflow-hidden rounded-l-[2.5rem] shadow-warm sm:-mr-8 md:-mr-10 lg:-mr-16"
          >
            <Image
              src="/images/milestone.webp"
              alt="Inside Benne Bros — a real moment from the café"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
