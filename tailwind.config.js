/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'dancing': ['"Dancing Script"', 'cursive'],
        'playfair': ['"Playfair Display"', 'serif'],
      },
      colors: {
        pastel: {
          pink: '#FFD6E8',
          blue: '#C4E4FF',
          purple: '#E5D4FF',
          yellow: '#FFF4C4',
          green: '#D4FFEA',
        }
      }
    },
  },
  plugins: [],
}
