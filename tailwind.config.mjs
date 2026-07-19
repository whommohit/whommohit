/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        // Centralized design tokens — restyle the whole site from here.
        accent: {
          DEFAULT: "#c2733f", // burnt terracotta — distinctive, warm, not default-indigo
          50: "#fbf3ee",
          100: "#f4ddc9",
          200: "#e9bd97",
          300: "#dd9c65",
          400: "#cf8250",
          500: "#c2733f",
          600: "#a15c31",
          700: "#7d4726",
          800: "#59331b",
          900: "#3a2112",
        },
        ink: {
          50: "#f7f6f4",
          100: "#e9e6e1",
          200: "#d3cdc4",
          300: "#b0a69a",
          400: "#867a6c",
          500: "#655a4d",
          600: "#4c4238",
          700: "#3a322b",
          800: "#26201b",
          900: "#161310",
          950: "#0c0a08",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "Georgia", "serif"],
        body: [
          "'Inter'",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      typography: () => ({
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
      }),
      spacing: {
        18: "4.5rem",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
