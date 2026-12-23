import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        title: ["var(--font-sans)", "system-ui", "sans-serif"],
        label: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        headline: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        /* Stitch DESIGN.md Canonical Typography Scale */
        "display-lg": ["56px", { lineHeight: "62px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "display-md": ["44px", { lineHeight: "50px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "display-md-mobile": ["28px", { lineHeight: "34px", letterSpacing: "0px", fontWeight: "700" }],
        "headline-lg": ["40px", { lineHeight: "48px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "headline-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "0px", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "38px", letterSpacing: "0px", fontWeight: "600" }],
        "headline-sm": ["28px", { lineHeight: "34px", letterSpacing: "0px", fontWeight: "600" }],
        "title-lg": ["22px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
        "title-md": ["18px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "400" }],
        "label-lg": ["16px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "500" }],
        "label-md": ["14px", { lineHeight: "18px", letterSpacing: "0.15px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "500" }],
        "mono-md": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "mono-sm": ["12px", { lineHeight: "16px", letterSpacing: "0px", fontWeight: "400" }],
      },
      colors: {
        /* Direct Stitch Brand Constants */
        "forest-green": "#123D35",
        "champagne-gold": "#C5A46D",
        ivory: "#F7F5EF",
        charcoal: "#202B29",
        white: "#FFFFFF",

        /* shadcn/ui Semantic Token Map */
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
          hover: "hsl(var(--primary-hover) / <alpha-value>)",
          container: "hsl(var(--primary-container) / <alpha-value>)",
          "container-foreground": "hsl(var(--primary-container-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "hsl(var(--gold) / <alpha-value>)",
          soft: "hsl(var(--gold-soft) / <alpha-value>)",
          container: "hsl(var(--gold-container) / <alpha-value>)",
          foreground: "hsl(var(--gold-foreground) / <alpha-value>)",
        },
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "24px",
      },
      maxWidth: {
        container: "1200px",
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "240ms",
        "surface-exit": "160ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 240ms cubic-bezier(0.2, 0, 0, 1)",
        "accordion-up": "accordion-up 160ms cubic-bezier(0.3, 0, 1, 1)",
        marquee: "marquee 20s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
