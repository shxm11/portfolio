/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#ffffff",
        mist: "#f4f3f1",
        line: "#e7e4df",
        blood: "#7f1d1d",
        bloodLight: "#b91c1c",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
      },
      fontSize: {
        eyebrow: ["0.85rem", { lineHeight: "1.2", letterSpacing: "0.22em" }],
        h1: ["clamp(2.5rem, 6vw + 1rem, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        h2: ["clamp(1.75rem, 4vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        glow: "0 0 40px rgba(127, 29, 29, 0.15)",
        "glow-md": "0 0 24px rgba(127, 29, 29, 0.1)",
      },
      keyframes: {
        swing: {
          "0%, 100%": { transform: "rotate(-6deg)" },
          "50%": { transform: "rotate(6deg)" },
        },
        breathe: {
          "0%, 100%": { boxShadow: "0 0 30px rgba(127, 29, 29, 0.08), 0 0 60px rgba(127, 29, 29, 0.04)" },
          "50%": { boxShadow: "0 0 45px rgba(127, 29, 29, 0.16), 0 0 90px rgba(127, 29, 29, 0.08)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        maskReveal: {
          "0%": { clipPath: "circle(0% at var(--mx) var(--my))" },
          "100%": { clipPath: "circle(120% at var(--mx) var(--my))" },
        },
      },
      animation: {
        swing: "swing 6s ease-in-out infinite",
        breathe: "breathe 5s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
