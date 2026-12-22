import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

// The tokens are hex values in CSS variables, which Tailwind can't make
// transparent by itself: without this, classes like border-foreground/80 or
// bg-secondary/10 silently produce no colour at all.
const token = (name: string) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-manrope)", "Manrope", "sans-serif"],
        body: ["var(--font-source-sans)", "Source Sans 3", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
      },
      colors: {
        background: token("--background"),
        foreground: token("--foreground"),
        primary: {
          DEFAULT: token("--primary"),
          foreground: token("--primary-foreground"),
        },
        secondary: token("--secondary"),
        card: token("--card"),
        muted: {
          DEFAULT: token("--muted"),
          foreground: token("--muted-foreground"),
        },
        border: token("--border"),
        success: token("--success"),
        warning: token("--warning"),
        error: token("--error"),
        destructive: token("--destructive"),

        "primary-accent": token("--primary-accent"),
        "foreground-accent": token("--foreground-accent"),
        "hero-background": token("--hero-background"),
      },
      transitionDuration: {
        mechanical: "150ms",
      },
      transitionTimingFunction: {
        mechanical: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
    },
  },
  plugins: [typography],
};
export default config;
