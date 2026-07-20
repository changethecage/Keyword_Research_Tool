/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutral desktop palette. Kept small and semantic so future tools
        // stay visually consistent with the shell.
        brand: {
          50: '#eef4ff',
          100: '#dbe6ff',
          500: '#3b6cf6',
          600: '#2f57d6',
          700: '#2646ad',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Segoe UI',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
