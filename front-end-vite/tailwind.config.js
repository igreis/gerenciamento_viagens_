/** @type {import('tailwindcss').Config} */ // copiei e colei do site
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: 'Inter',
      }
    },
  },
  plugins: [],
}