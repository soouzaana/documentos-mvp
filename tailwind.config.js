/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        brand: { 50: '#FFF4EC', 100: '#FFE4D0', 200: '#FFC7A0', 300: '#FFA467', 400: '#FB8238', 500: '#F26A1B', 600: '#D95510', 700: '#B3430D' },
        plum: { 50: '#F5F2FD', 100: '#EAE3FB', 200: '#D3C5F6', 300: '#B49DEE', 400: '#8F6EE2', 500: '#6C43D3', 600: '#5A33B8', 700: '#482A94', 800: '#35206E', 900: '#231249' },
        ok: { 50: '#EAF8EF', 100: '#CDEFD9', 500: '#1FA05A', 600: '#168A4B', 700: '#0F6C3A' },
        warn: { 50: '#FFF8DB', 100: '#FFEFA8', 400: '#F7C21B', 500: '#EAAE00', 700: '#7A5800' },
        danger: { 50: '#FDECEC', 100: '#FAD0D0', 500: '#E0383A', 600: '#C62828', 700: '#9E1D1D' },
        ink: { DEFAULT: '#2A2733', soft: '#4A4656', muted: '#6B677B' },
        line: '#E6E3EE',
        surface: '#F6F5F9',
      },
      keyframes: {
        scan: { '0%': { top: '2%' }, '100%': { top: '96%' } },
        flash: { '0%, 60%': { backgroundColor: '#FFE4D0' }, '100%': { backgroundColor: 'transparent' } },
        pop: { '0%': { opacity: '0', transform: 'scale(.92)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        bubble: { '0%': { opacity: '0', transform: 'translateY(6px) scale(.97)' }, '100%': { opacity: '1', transform: 'translateY(0) scale(1)' } },
        blink: { '0%, 80%, 100%': { opacity: '.25' }, '40%': { opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        scan: 'scan 2.2s ease-in-out infinite alternate',
        flash: 'flash 5s ease-out 1',
        pop: 'pop .25s ease-out both',
        bubble: 'bubble .3s ease-out both',
        blink: 'blink 1.1s infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
