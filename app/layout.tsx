import type { Metadata } from "next";
import { Fraunces, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";
import GrainOverlay from "@/components/GrainOverlay";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const SITE_URL = "https://bennebros.example.com";

export const metadata: Metadata = {
  title: "Benne Bros | Authentic Benne Dosa, Goregaon West Mumbai",
  description:
    "Karnataka's benne dosa, done the way it's meant to be — hand-pressed, ghee-drenched, table by table. Visit Benne Bros in Goregaon West, Mumbai. Open till 1 AM.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Benne Bros | Authentic Benne Dosa, Goregaon West Mumbai",
    description:
      "Karnataka's benne dosa, done the way it's meant to be — hand-pressed, ghee-drenched, table by table. Goregaon West, Mumbai.",
    url: SITE_URL,
    siteName: "Benne Bros",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Benne Bros — Butter Batter Brotherhood",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Benne Bros | Authentic Benne Dosa, Goregaon West Mumbai",
    description:
      "Karnataka's benne dosa, done the way it's meant to be — hand-pressed, ghee-drenched, table by table.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable}`}>
      <head>
        <link rel="preload" as="image" href="/images/hero-spread.webp" />
      </head>
      <body className="font-body antialiased text-[#2A1810]">
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}
