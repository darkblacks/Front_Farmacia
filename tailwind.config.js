/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111014',
        capsule: '#E53935',
        cream: '#F7F0DF',
        graphite: '#232027',
        neon: '#52FFE0'
      },
      boxShadow: {
        glow: '0 0 32px rgba(229, 57, 53, 0.35)',
        soft: '0 20px 70px rgba(0, 0, 0, 0.30)'
      },
      fontFamily: {
        display: ['Inter', 'Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}
