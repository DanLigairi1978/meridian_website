/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        meridian: {
          navy: '#0B3954',
          'navy-deep': '#07273A',
          ocean: '#1B6B93',
          'ocean-hover': '#145374',
          sage: '#548673',
          'sage-tint': '#EDF4F1',
          surface: '#F8F9F8',
          slate: '#334155',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
