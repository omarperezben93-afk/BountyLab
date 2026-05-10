/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111F',
        surface: '#0E1A2B',
        elevated: '#13233A',
        gold: '#F5C542',
        cyan: '#28D7E8',
        muted: '#8FA3BF',
        success: '#3DDC97',
        warning: '#FFB84D',
        danger: '#FF5C7A',
        paper: '#F7FAFC'
      },
      boxShadow: {
        glow: '0 0 40px rgba(40, 215, 232, 0.12)',
        gold: '0 0 36px rgba(245, 197, 66, 0.12)'
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif'
        ]
      }
    }
  },
  plugins: []
}
