/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fashion: {
          dark: '#0a0a0c',      // Dark matte background
          card: '#121215',      // Card charcoal
          border: '#1f1f25',    // Muted border
          gold: '#d4af37',      // Curated gold
          accent: '#e5c07b',    // Lighter warm gold
          champagne: '#f4ead4', // Warm cream
          gray: '#8e8e93',      // Slate text
          light: '#f5f5f7',     // Bright body text
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
