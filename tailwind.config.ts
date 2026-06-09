import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F3EA",
        surface: {
          DEFAULT: "#FFFDF8",
          alt: "#EBE4D3",
        },
        border: "#E5DED0",
        gold: {
          DEFAULT: "#C59B27", // Muted Trophy Gold
          light: "#E0B74A"
        },
        deepblue: "#0F172A",
        azure: "#2E7DE8",
        green: {
          pitch: "#1A7A3A",
        },
        crimson: "#D62839",
        text: {
          primary: "#0F172A",
          secondary: "#475569",
          tertiary: "#94A3B8",
          inverse: "#F8FAFC",
        }
      },
      fontFamily: {
        display: ['var(--font-oxanium)', 'sans-serif'],
        stats: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      backgroundImage: {
        'paper-texture': "url('/textures/paper-grain.png')",
      }
    },
  },
  plugins: [],
};
export default config;
