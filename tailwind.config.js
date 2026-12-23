/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        brand: {
          navy: '#0F2557',
          'navy-hover': '#1E3A8A',
          'navy-dark': '#1E3A8A',
          'navy-dark-hover': '#1D4ED8',
          tint: '#60A5FA',
        },
        surface: {
          light: '#FFFFFF',
          'light-subtle': '#F8FAFC',
          dark: '#09090B',
          'dark-elevated': '#111318',
        },
      },
    },
  },
  plugins: [],
};
