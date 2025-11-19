/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#007bff', // Example primary color
        'secondary': '#6c757d', // Example secondary color
        'light-gray': '#f8f9fa',
        'dark-blue': '#343a40',
        'accent-blue': '#0d6efd',
        'hover-blue': '#0b5ed7',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Assuming you'll use Inter or similar
      },
    },
  },
  plugins: [],
}