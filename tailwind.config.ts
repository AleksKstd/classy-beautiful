import tailwindcssAnimate from "tailwindcss-animate";
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          // Brand gold: backgrounds, borders and decoration (not small text on white)
          DEFAULT: "#C4A35A",
          light: "#E9DDC1",
          // Readable gold for text on white (contrast 4.6:1)
          dark: "#8A6D2F",
        },
        // Warm palette
        ivory: "#FBF7F2",
        champagne: "#F5ECDF",
        blush: {
          DEFAULT: "#F3E4DE",
          light: "#F9F1EE",
        },
        rose: {
          DEFAULT: "#C9998A",
          dark: "#8E5E51", // text on light backgrounds (contrast 5.3:1 on white)
        },
        // Warm neutrals (replace Tailwind's cool greys)
        taupe: {
          100: "#F4EFEB",
          200: "#E8DFD8",
          300: "#D3C6BD",
          400: "#A3958C", // decorative only: borders, icons. Never text (2.9:1 on white)
          500: "#76655C", // secondary text, AA on white/blush/champagne
          600: "#5F4F47",
          700: "#473A34",
        },
        cocoa: {
          DEFAULT: "#33241F",
          light: "#4A3832",
        },
        // Status colours, warmed to sit with the palette. Text shades: 600+ on
        // white and on their own 50/100 tints (all 4.5:1 or better).
        success: {
          50: "#F1F5EE",
          100: "#E1EBDA",
          200: "#C5D8B9",
          300: "#A2BF92",
          400: "#7CA06A",
          500: "#5E844C",
          600: "#4A6C3A",
          700: "#3C5830",
          800: "#2F4626",
        },
        warning: {
          50: "#FCF6E8",
          100: "#F8EAC8",
          200: "#F0D79A",
          300: "#E5BE66",
          400: "#D6A23C",
          500: "#B98424",
          600: "#8F6419",
          700: "#7A5518",
          800: "#5F4215",
        },
        danger: {
          50: "#FBF1EE",
          100: "#F6E0DA",
          200: "#EDC3B9",
          300: "#DFA092",
          400: "#CB7462",
          500: "#B5503C",
          600: "#9E3B29",
          700: "#8A2F20",
          800: "#6E251A",
        },
        brand: {
          black: "#000000",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "Times New Roman", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.4s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
