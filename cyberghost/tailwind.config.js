/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        zl: {
          black: '#000000',
          darkRed: '#970102',
          red: '#FB2629',
          white: '#F6F6F6',
          orange: '#f75817',
        },
      },
      fontFamily: {
        sans: [
          'TS Sans',
          'Helvetica Neue',
          'HelveticaNeue',
          'Inter Tight',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
