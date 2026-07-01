/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mango: {
          DEFAULT: '#FFD60A',
          dark: '#F2B807',
          glow: '#FFE45C',
        },
        cyan: {
          neon: '#00F0FF',
          glow: '#7DF9FF',
        },
        purple: {
          neon: '#B026FF',
          glow: '#D580FF',
        },
        bg: {
          base: '#07070C',
          surface: '#0E0E18',
          card: '#13131F',
          elevated: '#1A1A2A',
          border: '#23233A',
        },
        ink: {
          DEFAULT: '#F5F5FA',
          muted: '#9A9AB5',
          dim: '#5E5E7A',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'glow-mango': '0 0 24px rgba(255, 214, 10, 0.4), 0 0 48px rgba(255, 214, 10, 0.2)',
        'glow-cyan': '0 0 24px rgba(0, 240, 255, 0.4), 0 0 48px rgba(0, 240, 255, 0.2)',
        'glow-purple': '0 0 24px rgba(176, 38, 255, 0.4), 0 0 48px rgba(176, 38, 255, 0.2)',
        'inset-neon': 'inset 0 0 0 1px rgba(0, 240, 255, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'grid-move': 'grid-move 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'grid-move': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
      },
    },
  },
  plugins: [],
}
