/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#fff5f0',
          100: '#ffe8db',
          200: '#ffd4b8',
          300: '#ffb894',
          400: '#ff9d70',
          500: '#ff824c',
        },
      },
    },
  },
  plugins: [],
};
