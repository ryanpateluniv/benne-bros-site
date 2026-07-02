"use client";

import RevealHeading from "./RevealHeading";
import SectionDivider from "./SectionDivider";
import { ADDRESS, MAPS_URL, MAPS_EMBED_URL, TEL_URL, WHATSAPP_URL } from "@/lib/constants";

export default function VisitUs() {
  return (
    <section id="visit" className="relative py-20 md:py-32">
      <SectionDivider />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="md:col-span-6 lg:col-span-5">
          <span className="font-headline text-xl font-semibold uppercase tracking-[0.14em] text-forest">
            Visit
          </span>
          <RevealHeading
            as="h2"
            className="mt-3 font-headline text-4xl font-semibold text-primary sm:text-5xl"
          >
            Find Us In Goregaon West
          </RevealHeading>
          <p className="mt-5 max-w-md font-body text-base leading-relaxed text-[#2A1810]/80 md:text-lg">
            {ADDRESS}.
          </p>
          <p className="mt-4 font-body text-sm font-medium text-accent md:text-base">
            Open till 1 AM · 4.5★ · 148 Google reviews · ₹200–400 for two
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3.5 font-body text-sm font-medium text-background shadow-warm-sm transition-transform duration-300 hover:scale-105 sm:text-base"
            >
              WhatsApp Us
            </a>
            <a
              href={TEL_URL}
              className="rounded-full border-2 border-primary/50 px-6 py-3 font-body text-sm font-medium text-primary transition-colors duration-300 hover:border-primary hover:bg-primary/10 sm:text-base"
            >
              Call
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
        </div>

        <div className="md:col-span-6 md:col-start-7 lg:col-span-7 lg:col-start-6">
          <div className="h-80 overflow-hidden rounded-2xl shadow-warm md:h-full md:min-h-[26rem]">
            <iframe
              title="Benne Bros location on Google Maps"
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full grayscale-[15%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
