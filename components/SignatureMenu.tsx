"use client";

import { motion } from "framer-motion";
import DishImage from "./DishImage";
import RevealHeading from "./RevealHeading";
import Marquee from "./Marquee";
import MenuLightbox from "./MenuLightbox";
import { MENU_ITEMS } from "@/lib/constants";

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.08 },
  }),
};

export default function SignatureMenu() {
  return (
    <section id="menu" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-headline text-xl font-semibold uppercase tracking-[0.14em] text-forest">
              The Menu
            </span>
            <span className="inline-flex items-center rounded-full border border-subtle/40 bg-subtle/10 px-3 py-1 font-body text-[11px] font-medium text-subtle">
              All Items Available in Jain
            </span>
          </div>
          <RevealHeading
            as="h2"
            className="mt-3 font-headline text-4xl font-semibold text-primary sm:text-5xl"
          >
            Start With The Classics
          </RevealHeading>
          <p className="mt-4 font-body text-base leading-relaxed text-[#2A1810]/75 md:text-lg">
            A full menu&rsquo;s worth of dosa, idli, and tiffin — here&rsquo;s
            where most people start.
          </p>
        </div>
      </div>

      <div className="my-12 md:my-16">
        <Marquee />
      </div>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {MENU_ITEMS.map((item, i) => {
            const isFeatured = i === 0;
            return (
              <motion.div
                key={item.name}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className={`group relative overflow-hidden rounded-2xl shadow-warm-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm ${
                  isFeatured ? "col-span-2" : ""
                }`}
              >
                {item.image ? (
                  <>
                    <div
                      className={`relative w-full overflow-hidden ${
                        isFeatured ? "aspect-[16/10]" : "aspect-[4/5]"
                      }`}
                    >
                      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                        <DishImage
                          src={item.image}
                          alt={item.name}
                          priority={isFeatured}
                          sizes={
                            isFeatured
                              ? "(min-width: 768px) 66vw, 100vw"
                              : "(min-width: 768px) 33vw, 50vw"
                          }
                          className="h-full w-full"
                        />
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-dish/95 via-dish/45 to-transparent p-4 pt-12 md:p-5">
                      <h3
                        className={`font-headline font-semibold text-background ${
                          isFeatured ? "text-2xl md:text-3xl" : "text-base md:text-lg"
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`mt-1 font-body text-background/75 ${
                          isFeatured ? "text-sm md:text-base" : "text-xs md:text-sm"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex aspect-[4/5] h-full flex-col justify-end bg-dish p-4 md:p-5">
                    <h3 className="font-headline text-base font-semibold text-background md:text-lg">
                      {item.name}
                    </h3>
                    <p className="mt-1 font-body text-xs text-background/75 md:text-sm">
                      {item.description}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center md:mt-16">
          <MenuLightbox />
        </div>
      </div>
    </section>
  );
}
