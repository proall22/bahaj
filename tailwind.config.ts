import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050816",
        surface: "#0B1220",
        primary: "#FFFFFF",
        gold: {
          DEFAULT: "#F4B942",
          light: "#FFD36A",
        },
        slate: "#64748B",
        text: "#D1D5DB",
        muted: "#94A3B8",
        white: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1280px",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(0, 0, 0, 0.2)",
        card: "0 1px 3px rgba(0, 0, 0, 0.3), 0 10px 15px -5px rgba(0, 0, 0, 0.4)",
      },
      borderRadius: {
        xl: "16px",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.85)" },
        },
        "dash-flow": {
          to: { strokeDashoffset: "-40" },
        },
        "rise-in": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        "dash-flow": "dash-flow 3.2s linear infinite",
        "rise-in": "rise-in 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
