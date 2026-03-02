/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'studio-bg': '#0a0a0a',
        'studio-surface': '#1a1a1a',
        'studio-text': '#f4f4f5',
        'studio-muted': '#a1a1aa',
        'studio-accent': '#c4a47c',
      },
      fontFamily: {
        'druk': ['Druk Wide Bold', 'sans-serif'],
        'outfit': ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
