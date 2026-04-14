import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f3f9",
          100: "#d9e0ef",
          200: "#b3c1df",
          300: "#8da2cf",
          400: "#6683bf",
          500: "#4064af",
          600: "#33508c",
          700: "#263c69",
          800: "#1B2A4A",
          900: "#0f1a2e",
          950: "#080d17",
        },
        gold: {
          50: "#fdf9f0",
          100: "#f9f0d9",
          200: "#f3e1b3",
          300: "#e6c97a",
          400: "#d4af5a",
          500: "#C5A55A",
          600: "#a8893a",
          700: "#8a6e2e",
          800: "#6c5523",
          900: "#4e3d19",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
