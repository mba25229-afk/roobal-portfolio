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
        base: "#0a0e1a",
        surface: "#1a1f2e",
        accent: "#3b82f6",
        accentAlt: "#0ea5e9",
        textPrimary: "#f1f5f9",
        textSecondary: "#94a3b8",
        textMuted: "#64748b",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0, 0, 0, 0.35)",
        glow: "0 0 20px rgba(59, 130, 246, 0.4)",
        "glow-hover": "0 0 30px rgba(59, 130, 246, 0.6)",
        "photo-glow": "0 0 40px rgba(59, 130, 246, 0.45)",
      },
      borderRadius: {
        xl: "12px",
        pill: "20px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.4s ease-out both",
        pulse: "pulse 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
      },
      backgroundImage: {
        'grid-pattern': "repeating-linear-gradient(0deg, rgba(59, 130, 246, 0.03) 0px, rgba(59, 130, 246, 0.03) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(59, 130, 246, 0.03) 0px, rgba(59, 130, 246, 0.03) 1px, transparent 1px, transparent 40px)",
      }
    },
  },
  plugins: [],
};

export default config;
