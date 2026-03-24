/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          100: '#ffe4ef',
          200: '#fecddf',
          300: '#f9a8c4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
        },
        accent: {
          300: '#a7f3d0',
          400: '#6ee7b7',
          500: '#34d399',
        },
        cream: {
          50: '#fffdf8',
          100: '#fff7ed',
        },
        ink: {
          700: '#334155',
          800: '#1f2937',
          900: '#0f172a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
