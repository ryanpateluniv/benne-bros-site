import Image from "next/image";
import { ADDRESS, INSTAGRAM_URL } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dish text-background/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="flex items-start gap-3">
          <div className="relative h-11 w-11 shrink-0">
            <Image
              src="/images/logo.webp"
              alt="Benne Bros"
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>
          <div>
            <p className="font-headline text-xl font-semibold text-background">
              Benne Bros
            </p>
            <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-background/65">
              {ADDRESS}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-background/50">
            Follow Along
          </span>
          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Benne Bros on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-background/25 text-background/80 transition-colors duration-300 hover:border-background hover:text-background"
            >
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Benne Bros on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-background/25 text-background/80 transition-colors duration-300 hover:border-background hover:text-background"
            >
              <FacebookIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-3 px-5 py-6 text-center font-body text-xs text-background/50 md:flex-row md:px-8 md:text-left">
          <p>© {year} Benne Bros. All rights reserved.</p>
          <p className="font-headline text-sm italic text-background/60">
            Made with love in Goregaon West
          </p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.5H16l.5-3H13.5V8.3c0-.87.24-1.46 1.5-1.46H16.6V4.14C16.3 4.1 15.3 4 14.1 4c-2.4 0-4.1 1.47-4.1 4.16V10.5H7.5v3H10V21h3.5z" />
    </svg>
  );
}
