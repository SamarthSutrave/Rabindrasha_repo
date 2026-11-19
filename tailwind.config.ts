import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#101C33",
          deep: "#0B1323",
          light: "#172744",
        },
        deepblue: {
          DEFAULT: "#142944",
          dark: "#0E1D31",
          light: "#1C375C",
        },
        ocean: {
          DEFAULT: "#176B87",
          dark: "#104E63",
          light: "#208EAF",
        },
        techteal: {
          DEFAULT: "#20B7B0",
          hover: "#1aa19b",
          light: "#50d6cf",
          subtle: "rgba(32, 183, 176, 0.12)",
        },
        violet: {
          DEFAULT: "#8065D8",
          dark: "#684ec2",
          light: "#9d88e6",
          subtle: "rgba(128, 101, 216, 0.12)",
        },
        gold: {
          DEFAULT: "#E3A64B",
          dark: "#c78c35",
          light: "#ecc076",
          subtle: "rgba(227, 166, 75, 0.12)",
        },
        brandwhite: "#F5F7FA",
        secondarygrey: "#AEBBCB",
        lightbg: "#F3F6F9",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "marquee": "marquee 25s linear infinite",
        "shimmer": "shimmer 2.5s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      boxShadow: {
        "glow-teal": "0 0 25px -5px rgba(32, 183, 176, 0.35)",
        "glow-ocean": "0 0 25px -5px rgba(23, 107, 135, 0.35)",
        "glow-violet": "0 0 25px -5px rgba(128, 101, 216, 0.35)",
        "glow-gold": "0 0 25px -5px rgba(227, 166, 75, 0.35)",
        "card-dark": "0 10px 30px -10px rgba(8, 14, 26, 0.7)",
      },
    },
  },
  plugins: [],
};
export default config;
