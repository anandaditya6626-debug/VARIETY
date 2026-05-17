import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fbf2e9",
        ivory: "#f6eee3",
        maroon: "#781e2a",
        ruby: "#7f2c64",
        purple: "#5f2e6a",
        gold: "#c59b58",
        charcoal: "#212121",
        parchment: "#f7efe2",
        "warm-brown": "#3d2b1f",
        "deep-wine": "#4a1525",
        "dark-bg": "#120a0a",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(33, 33, 33, 0.07)",
        "soft-lg": "0 16px 50px rgba(33, 33, 33, 0.10)",
        cinematic: "0 30px 60px rgba(33, 33, 33, 0.15), 0 8px 20px rgba(33, 33, 33, 0.08)",
        glow: "0 0 60px rgba(197, 155, 88, 0.25)",
        "glow-lg": "0 0 100px rgba(197, 155, 88, 0.35)",
        maroon: "0 20px 50px rgba(120, 30, 42, 0.25)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
      },
      backgroundImage: {
        "soft-radial":
          "radial-gradient(circle at top left, rgba(197, 155, 88, 0.18), transparent 35%), radial-gradient(circle at right, rgba(125, 44, 100, 0.12), transparent 32%)",
        "warm-gradient":
          "linear-gradient(135deg, #fbf2e9 0%, #f6eee3 30%, #f3e8da 60%, #f0e2d0 100%)",
        "dark-gradient":
          "linear-gradient(135deg, #120a0a 0%, #1a0f0f 50%, #2b1a0f 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #c59b58 0%, #e8c67e 50%, #c59b58 100%)",
      },
      scale: {
        "102": "1.02",
        "103": "1.03",
        "105": "1.05",
        "108": "1.08",
        "110": "1.10",
        "115": "1.15",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-gentle": "float-gentle 5s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        shimmer: "shimmer 3s ease-in-out infinite",
        marquee: "marquee 35s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-gentle": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "1200": "1200ms",
      },
    },
  },
  plugins: [],
};

export default config;
