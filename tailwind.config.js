/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#142026',
        navy: '#102A43',
        cream: '#F7F3EA',
        gold: '#C9A45C',
        mist: '#D7E0E8',
      },
      boxShadow: {
        paper: '0 20px 60px rgba(16, 42, 67, 0.12)',
      },
    },
  },
  plugins: [],
}
