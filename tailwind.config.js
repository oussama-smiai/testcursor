/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#003B95',
          dark: '#00224F',
          light: '#0057B8',
        },
        secondary: {
          DEFAULT: '#FEBB02',
        },
      },
    },
  },
  plugins: [],
}
