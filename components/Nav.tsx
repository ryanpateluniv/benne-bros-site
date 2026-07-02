"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/constants";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.82);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 shadow-warm-sm backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Benne Bros home">
          <LogoMark variant="sm" />
          <span
            className={`hidden font-headline text-lg font-semibold transition-colors duration-500 sm:inline ${
              scrolled ? "text-primary" : "text-background drop-shadow-sm"
            }`}
          >
            Benne Bros
          </span>
        </a>

        <div className="flex items-center gap-2.5">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Benne Bros on Instagram"
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ease-out ${
              scrolled ? "bg-accent text-white" : "bg-white text-accent"
            }`}
          >
            <InstagramIcon className="h-[18px] w-[18px]" />
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Benne Bros on WhatsApp"
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ease-out ${
              scrolled ? "bg-accent text-white" : "bg-white text-accent"
            }`}
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </header>
  );
}

// lucide-react ships only generic UI glyphs, not trademarked brand logos —
// these are hand-drawn to match lucide's stroke-width for visual consistency.
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.48 1.32 4.99L2 22l5.25-1.38a9.9 9.9 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm5.8 14.19c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.11.11-1.79-.11-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.09 1-2.37c.24-.27.53-.34.7-.34.18 0 .35 0 .5.01.16 0 .38-.06.6.46.24.57.8 1.98.87 2.12.07.14.11.3.02.49-.09.19-.14.3-.27.46-.14.16-.28.36-.4.48-.14.14-.28.29-.12.57.16.28.71 1.17 1.52 1.9 1.05.94 1.93 1.23 2.21 1.37.28.14.44.12.6-.07.16-.19.68-.79.86-1.06.18-.27.35-.22.6-.13.24.09 1.55.73 1.81.87.27.13.45.2.51.31.07.12.07.65-.17 1.33z" />
    </svg>
  );
}
