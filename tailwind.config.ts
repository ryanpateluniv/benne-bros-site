import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8A4B36",
        background: "#F3E6D3",
        accent: "#6B1F24",
        subtle: "#7C8A5E",
        forest: "#3D4F2E",
        dish: "#1A1210",
      },
      fontFamily: {
        headline: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        accent: ["var(--font-caveat)", "cursive"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
      boxShadow: {
        warm: "0 12px 40px -12px rgba(58, 30, 17, 0.35)",
        "warm-sm": "0 6px 20px -8px rgba(58, 30, 17, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
