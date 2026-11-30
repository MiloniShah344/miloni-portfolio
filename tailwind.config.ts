import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F5F1E9",
        paper: "#FBF8F2",
        charcoal: "#292823",
        olive: "#5F6B3A",
        line: "#DDD6C6",
        muted: "#6B675C",
      },
      fontFamily: { sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"] },
      boxShadow: { soft: "0 1px 2px rgba(41,40,35,0.05), 0 4px 14px rgba(41,40,35,0.04)" },
    },
  },
  plugins: [],
};
export default config;
