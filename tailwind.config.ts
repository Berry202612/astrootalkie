import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: "#FF6B00",
          deep: "#E85D04",
          soft: "#FF8A3D",
          glow: "#FFB070",
        },
        gold: { DEFAULT: "#F5B942", soft: "#FCD98A", dim: "#B8862B" },
        obsidian: { DEFAULT: "#0A0A0C", 900: "#0A0A0C", 800: "#121216", 700: "#1A1A20", 600: "#24242C" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "saffron-gradient": "linear-gradient(135deg, #FF8A3D 0%, #FF6B00 45%, #E85D04 100%)",
        "gold-gradient": "linear-gradient(135deg, #FCD98A 0%, #F5B942 50%, #FF8A3D 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(255,107,0,0.55)",
        "glow-lg": "0 0 120px -20px rgba(255,107,0,0.6)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 60s linear infinite",
        "spin-slower": "spin-slow 120s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
