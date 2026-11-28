import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8F9F6",
        foreground: "#171A19",
        muted: {
          DEFAULT: "#737B76",
          light: "#959D98",
          dark: "#4B514E",
        },
        accent: {
          DEFAULT: "#718F7D",
          hover: "#5D7A68",
          light: "#EAF0EC",
          dark: "#475D50",
        },
        card: {
          DEFAULT: "#FFFFFF",
          muted: "#F3F5F2",
        },
        border: {
          DEFAULT: "#E6EAE5",
          subtle: "#EFF2EE",
          dark: "#CCD3CB",
        },
        surface: {
          DEFAULT: "#F4F6F3",
          hover: "#EAEFEA",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.02)",
        card: "0 4px 16px -2px rgba(23, 26, 25, 0.05), 0 2px 6px -2px rgba(23, 26, 25, 0.03)",
        elevated: "0 12px 32px -4px rgba(23, 26, 25, 0.08), 0 4px 12px -2px rgba(23, 26, 25, 0.04)",
      },
      borderRadius: {
        subtle: "6px",
        card: "10px",
        modal: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
