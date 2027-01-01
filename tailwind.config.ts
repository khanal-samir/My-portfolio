import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx,mdx}"],
  theme: { extend: {} },
  plugins: [],
};
export default config;
