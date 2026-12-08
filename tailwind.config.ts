import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#080808", gold: "#FFBF00", silver: "#C0C0C0" },
    fontFamily: { display: ["Arial Narrow", "Impact", "sans-serif"] },
    backgroundImage: { "grid-metal": "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)" }
  }},
  plugins: []
};
export default config;