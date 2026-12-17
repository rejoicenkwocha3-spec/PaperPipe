import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000", nav: "#2c2c2c", canvas: "#f7f7f7", navy: "#001a51",
        yellow: { DEFAULT: "#fef95d", soft: "#fffee1" },
        pink: { DEFAULT: "#ffa5ec", soft: "#ffe8fa" },
        mint: { DEFAULT: "#5afda5", soft: "#e3ffee" },
        amber: { DEFAULT: "#fec017", soft: "#fff4d6" },
        sky: { DEFAULT: "#26c6ff", soft: "#ddf4ff" },
      },
      fontFamily: { sans: ["Inter Tight", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"] },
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
