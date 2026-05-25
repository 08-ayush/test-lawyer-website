import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "rgb(var(--ui-border) / <alpha-value>)",
        background: "rgb(var(--ui-background) / <alpha-value>)",
        foreground: "rgb(var(--ui-foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--ui-primary) / <alpha-value>)",
          foreground: "rgb(var(--ui-primary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--ui-accent) / <alpha-value>)",
          foreground: "rgb(var(--ui-foreground) / <alpha-value>)",
        },
        muted: {
          foreground: "rgb(var(--ui-muted-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "rgb(var(--ui-destructive) / <alpha-value>)",
          foreground: "rgb(var(--ui-destructive-foreground) / <alpha-value>)",
        },
        ring: "rgb(var(--ui-ring) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};

export default config;