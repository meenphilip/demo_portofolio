/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Dark mode - Deep charcoal/navy with neon accents
        dark: {
          bg: '#0f0f1e',
          surface: '#1a1a2e',
          border: '#2d2d44',
        },
        neon: {
          cyan: '#00f0ff',
          purple: '#b344ff',
          pink: '#ff006e',
          lime: '#00ff88',
        },
        // Light mode - Soft gray/white with pastel accents
        light: {
          bg: '#e2e2e2',
          surface: '#f0f0f0',
          border: '#cccccc',
        },
        pastel: {
          blue: '#a0c4ff',
          purple: '#d0a4ff',
          pink: '#ffb3e6',
          green: '#b3ffe0',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundColor: {
        'glass-dark': 'rgba(15, 15, 30, 0.7)',
        'glass-light': 'rgba(255, 255, 255, 0.7)',
      },
      borderColor: {
        'glass-dark': 'rgba(255, 255, 255, 0.1)',
        'glass-light': 'rgba(0, 0, 0, 0.1)',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.5)',
        'glow-purple': '0 0 20px rgba(179, 68, 255, 0.5)',
        'glow-pink': '0 0 20px rgba(255, 0, 110, 0.5)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.37)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scroll': 'scroll 20s linear infinite',
        'gradientShift': 'gradientShift 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
