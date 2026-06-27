/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3182ce',
          dark: '#2c5282',
        },
        secondary: {
          DEFAULT: '#38a169',
        }
      }
    },
  },
  plugins: [],
}