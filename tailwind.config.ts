import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0b0b",
        orange: "#ff6a2b",
        "card-orange": "#f97316",
        "neon-green": "#b9ff2c",
        grey: "#6b6b6b",
        sidebar: "#f4f4f4",
      },
    },
  },
  plugins: [],
};

export default config;
