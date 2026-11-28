import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        forest: {
          50: "#f0f7f4",
          100: "#dcf0e7",
          200: "#bbe0d1",
          300: "#8fcab5",
          400: "#5fae95",
          500: "#3d9179",
          600: "#2d7461",
          700: "#265d4f",
          800: "#214a40",
          900: "#1d3e36",
          950: "#0d231e",
        },
        skyclean: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          500: "#0284c7",
          700: "#0369a1",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
