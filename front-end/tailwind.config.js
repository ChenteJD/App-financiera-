/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#41A632', // Vibrant Green
          dark: '#05260A',    // Deep Forest (Blackish)
        },
        secondary: '#5D8C56', // Sage
        accent: '#C9F2BD',    // Pale Green
        mint: '#DFF2DC',      // Background Mint
      }
    },
  },
  plugins: [],
}
