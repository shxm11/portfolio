/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        display: ["Anton", "Impact", "sans-serif"],
      },
      colors: {
        paper: '#f4efe6',
        paper2: '#eae2d3',
        ink: '#0e0d12',
        'ink-soft': '#4b4752',
        spider: {
          DEFAULT: '#c8102e',
          dark: '#8c0a1e',
          light: '#f6d5d9',
        },
      },
    },
  },
  plugins: [],
}
