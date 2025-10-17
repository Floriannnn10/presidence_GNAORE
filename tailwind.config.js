/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'patriotic-blue': '#1e3a8a',
        'patriotic-red': '#dc2626',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['BBH Sans Bogle', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
