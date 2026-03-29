/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf8ee',
          100: '#f9efd0',
          200: '#f2d98f',
          300: '#ebc355',
          400: '#e0a822',
          500: '#c48a0a',
          600: '#9e6d08',
          700: '#7a520a',
          800: '#64420f',
          900: '#533712',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
}
