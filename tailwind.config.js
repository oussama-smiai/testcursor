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
          DEFAULT: '#003580',
          dark: '#00224f',
          light: '#0057b8',
        },
        secondary: {
          DEFAULT: '#febb02',
        }
      }
    },
  },
  plugins: [],
}
