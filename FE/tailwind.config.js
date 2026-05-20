/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8f5',
          100: '#d6efe8',
          500: '#16866f',
          600: '#0f6f5c',
          700: '#0b594b'
        },
        ink: '#1d2730'
      },
      boxShadow: {
        soft: '0 12px 32px rgba(15, 35, 50, 0.08)'
      }
    }
  },
  plugins: []
};
