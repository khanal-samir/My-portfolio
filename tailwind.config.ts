import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      screens: {
        xl: "1250px",
        lg: "950px",
        md: "700px",
        sm: "500px",
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) =>
      addVariant("hoverable", "@media (hover: hover) and (pointer: fine)"),
    ),
  ],
};
export default config;
