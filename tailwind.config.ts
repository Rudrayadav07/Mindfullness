import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: "#efe4d8",
        parchment: "#faf6f1",
        sage: "#9daf9c",
        rosewood: "#8f6f70",
        clay: "#c9b6a6",
        ink: "#2a2826",
        mist: "#f5f1eb",
      },
      boxShadow: {
        soft: "0 24px 60px rgba(87, 73, 59, 0.12)",
        card: "0 10px 30px rgba(87, 73, 59, 0.08)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top, rgba(157, 175, 156, 0.28), transparent 38%), radial-gradient(circle at 80% 20%, rgba(143, 111, 112, 0.2), transparent 22%), linear-gradient(180deg, #fbf8f4 0%, #f4eee8 100%)",
      },
      fontFamily: {
        serif: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
