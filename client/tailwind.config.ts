import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        sand: "#fff8ef",
        spice: "#f97316",
        leaf: "#16a34a",
        berry: "#be123c",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.10)",
      },
      backgroundImage: {
        "hero-wash":
          "radial-gradient(circle at top left, rgba(249,115,22,0.26), transparent 36%), radial-gradient(circle at top right, rgba(20,184,166,0.20), transparent 32%), linear-gradient(180deg, #fffaf3 0%, #fff 55%, #fff7ed 100%)",
      },
    },
  },
  daisyui: {
    themes: [
      {
        kusuma: {
          primary: "#ea580c",
          secondary: "#0f766e",
          accent: "#dc2626",
          neutral: "#1f2937",
          "base-100": "#fffaf3",
          "base-200": "#ffffff",
          "base-300": "#ffedd5",
          info: "#0284c7",
          success: "#15803d",
          warning: "#d97706",
          error: "#dc2626",
        },
      },
      "business",
    ],
  },
  plugins: [daisyui],
};

export default config;
