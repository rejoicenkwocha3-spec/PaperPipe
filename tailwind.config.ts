import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000", nav: "#2b2b2b", canvas: "#f6f6f6",
        yellow: { DEFAULT: "#fbf55a", soft: "#f7f9a0" },
        pink: { DEFAULT: "#fba5ea", soft: "#fbd0f1" },
        mint: { DEFAULT: "#a3fbc6", deep: "#55fb9f" },
        amber: { DEFAULT: "#fdb813" },
        sky: { DEFAULT: "#9ee0f8", deep: "#16a8e8" },
      },
      fontFamily: { sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"] },
      letterSpacing: { tightest: "-0.055em", display: "-0.045em" },
      backgroundImage: {
        "hero-grad": "linear-gradient(60deg,#a0fbc6 0%,#d6fba4 50%,#f8f89c 100%)",
        "pink-yellow": "linear-gradient(135deg,#fbcbf0 0%,#fbf55a 100%)",
        "ticker": "linear-gradient(90deg,#2b2b2b 0%,#fba5ea 18%,#fba5ea 40%,#fdd77a 70%,#fbf55a 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
