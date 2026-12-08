/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF1E6',
        brand: {
          DEFAULT: '#F97316',
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FFD6B0',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        ink: '#171717',
        soft: '#FFD6B0',
      },
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,23,23,0.04), 0 8px 24px -8px rgba(234,88,12,0.12)',
        lift: '0 12px 32px -8px rgba(234,88,12,0.22)',
        glow: '0 0 0 4px rgba(249,115,22,0.15), 0 8px 30px -4px rgba(249,115,22,0.45)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        popIn: { '0%': { opacity: '0', transform: 'scale(0.94)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '0.6' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
        glowSweep: { '0%, 100%': { opacity: '0.55' }, '50%': { opacity: '1' } },
      },
      animation: {
        fadeIn: 'fadeIn 0.45s ease both',
        popIn: 'popIn 0.3s ease both',
        pulseRing: 'pulseRing 1.8s ease-out infinite',
        glowSweep: 'glowSweep 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
