import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
      },
      colors: {
        brand: {
          obsidian: "#0A0A0A",
          charcoal: "#1A1A1A",
          pearl: "#F8F9FA",
          yellow: "#FFCC00",
          muted: "#64748B",
        },
      },
      borderRadius: {
        "premium-sm": "12px",
        "premium-md": "20px",
        "premium-lg": "32px",
      },
      boxShadow: {
        "clay-soft":
          "0 4px 20px -2px rgba(0, 0, 0, 0.03), 0 12px 40px -4px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};
export default config;
