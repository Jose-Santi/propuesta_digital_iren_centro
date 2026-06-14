import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        "primary-fixed": "#d4e3ff",
        "error": "#ba1a1a",
        "primary": "#00284e",
        "on-tertiary-fixed-variant": "#28486f",
        "on-secondary": "#ffffff",
        "surface-dim": "#ccdbf2",
        "tertiary-fixed": "#d3e4ff",
        "surface-container-lowest": "#ffffff",
        "inverse-surface": "#233143",
        "on-error-container": "#93000a",
        "on-secondary-fixed": "#001f24",
        "error-container": "#ffdad6",
        "surface-container-highest": "#d4e4fa",
        "on-error": "#ffffff",
        "surface-variant": "#d4e4fa",
        "tertiary-fixed-dim": "#a9c9f6",
        "primary-fixed-dim": "#a4c9ff",
        "surface-bright": "#f8f9ff",
        "surface-tint": "#336097",
        "outline": "#737780",
        "on-primary-fixed-variant": "#15487d",
        "on-primary-fixed": "#001c39",
        "surface": "#f8f9ff",
        "inverse-on-surface": "#e9f1ff",
        "on-primary-container": "#80aae6",
        "surface-container": "#e5efff",
        "secondary-container": "#6debfd",
        "on-secondary-fixed-variant": "#004f57",
        "on-secondary-container": "#006974",
        "primary-container": "#023e73",
        "secondary": "#006973",
        "on-tertiary-container": "#8cabd6",
        "on-surface-variant": "#42474f",
        "on-background": "#0d1c2d",
        "tertiary-container": "#1d3f65",
        "background": "#f8f9ff",
        "outline-variant": "#c2c6d1",
        "surface-container-low": "#eef4ff",
        "on-surface": "#0d1c2d",
        "on-tertiary-fixed": "#001c38",
        "inverse-primary": "#a4c9ff",
        "surface-container-high": "#dbe9ff",
        "tertiary": "#00294d",
        "on-tertiary": "#ffffff",
        "secondary-fixed": "#94f1ff",
        "secondary-fixed-dim": "#56d7e9",
        "on-primary": "#ffffff",
        "custom-ice": "#E8F7FA"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-desktop": "32px",
        "margin-mobile": "16px",
        "gutter": "16px",
        "stack-lg": "24px",
        "stack-md": "16px",
        "unit": "4px",
        "container-max-width": "1200px",
        "stack-sm": "8px"
      },
      fontFamily: {
        "display-lg": ["var(--font-inter)", "sans-serif"],
        "headline-md": ["var(--font-inter)", "sans-serif"],
        "body-md": ["var(--font-inter)", "sans-serif"],
        "headline-lg": ["var(--font-inter)", "sans-serif"],
        "body-lg": ["var(--font-inter)", "sans-serif"],
        "label-lg": ["var(--font-inter)", "sans-serif"],
        "label-sm": ["var(--font-inter)", "sans-serif"],
        "headline-lg-mobile": ["var(--font-inter)", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "headline-lg": ["24px", { lineHeight: "32px", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
        "headline-lg-mobile": ["22px", { lineHeight: "28px", fontWeight: "700" }]
      }
    },
  },
  plugins: [],
};

export default config;
