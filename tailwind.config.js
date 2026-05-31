/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0d3b23', light: '#185e3a' },
        secondary: { DEFAULT: '#d4af37', light: '#e6c867' },
        accent: '#e8f3ee',
        offwhite: '#fcfcfc'
      },
      boxShadow: {
        'glass': '0 10px 30px rgba(13, 59, 35, 0.08)',
        'glow': '0 10px 20px rgba(212, 175, 55, 0.3)',
      },
      fontFamily: {
        primary: ['Cairo', 'sans-serif'],
        secondary: ['Amiri', 'serif'],
        inter: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
