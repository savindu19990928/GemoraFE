export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ink: '#07080a',
        coal: '#0d0f12',
        graphite: '#161a1e',
        steel: '#242a30',
        cream: '#f4f1ea',
        mist: '#a5a49f',
        gold: {
          DEFAULT: '#c9a227',
          light: '#e7c96a',
          dark: '#8c6f1a',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      boxShadow: {
        lift: '0 24px 60px -24px rgba(0,0,0,0.85)',
        goldglow: '0 0 0 1px rgba(201,162,39,0.35), 0 18px 50px -20px rgba(201,162,39,0.35)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
      },
    },
  },
  plugins: [],
}
