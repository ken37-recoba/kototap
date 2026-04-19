import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fredoka'", "'M PLUS Rounded 1c'", "system-ui", "sans-serif"],
        body: ["'M PLUS Rounded 1c'", "system-ui", "sans-serif"],
      },
      colors: {
        // Warm, kid-friendly palette
        coral: {
          50: "#fff1ee",
          100: "#ffddd3",
          200: "#ffb9a5",
          300: "#ff9277",
          400: "#ff6a48",
          500: "#ef4f2e",
          600: "#c43a1c",
          700: "#8f2a13",
        },
        sky2: {
          50: "#ecfaff",
          100: "#cef0ff",
          200: "#9fe0ff",
          300: "#5ec8ff",
          400: "#34b3f2",
          500: "#1d95d4",
          600: "#1576a8",
          700: "#105c82",
        },
        sunny: {
          50: "#fffaea",
          100: "#fff0bd",
          200: "#ffe488",
          300: "#ffd34a",
          400: "#fabe1f",
          500: "#e8a307",
          600: "#b27c05",
          700: "#7b5503",
        },
        emerald2: {
          50: "#edfbf2",
          100: "#caf4d8",
          200: "#97e8b4",
          300: "#58d38b",
          400: "#2eb36a",
          500: "#1d9055",
          600: "#16713f",
          700: "#0f5730",
        },
      },
      borderRadius: {
        chunky: "1.25rem",
      },
      boxShadow: {
        kid: "0 8px 0 rgba(0,0,0,0.12)",
        pop: "0 6px 0 #c43a1c",
        sky: "0 6px 0 #1576a8",
      },
    },
  },
  plugins: [],
};

export default config;
