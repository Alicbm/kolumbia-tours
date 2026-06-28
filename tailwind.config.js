/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B4332',
          light: '#2D6A4F',
          soft: '#D1FAE5',
          dark: '#0D2B21',
          muted: '#52796F',
        },
        sea: {
          DEFAULT: '#0D9488',
          light: '#5EEAD4',
          soft: '#CCFBF1',
          dark: '#0F766E',
        },
        gold: {
          DEFAULT: '#D97706',
          warm: '#E8AC40',
          light: '#FCD34D',
          soft: '#FEF3C7',
          dark: '#B45309',
        },
        sand: {
          DEFAULT: '#FBF5E6',
          50: '#FDFAF2',
          100: '#F5F0E8',
          200: '#E8DFC8',
          300: '#D4C9A8',
        },
        'tour-dark': '#1C1917',
        'tour-gray': {
          DEFAULT: '#78716C',
          light: '#A8A29E',
          muted: '#D6D3D1',
        },
        card: '#FFFFFF',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(27,67,50,0.07)',
        hover: '0 8px 36px rgba(27,67,50,0.14)',
        gold: '0 4px 24px rgba(216,119,6,0.28)',
      },
    },
  },
  plugins: [],
}
