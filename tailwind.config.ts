import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          0: '#0B0F19',
          1: '#11172A',
          2: '#1A2138',
          3: '#232C46',
        },
        purple:  { DEFAULT: '#7C3AED', glow: '#A78BFA' },
        cyan:    { DEFAULT: '#00D9FF', glow: '#67E8F9' },
        pink:    { DEFAULT: '#EC4899', glow: '#F9A8D4' },
        emerald: { DEFAULT: '#10B981', glow: '#6EE7B7' },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'fade-up':       'fade-up 500ms cubic-bezier(.16,1,.3,1) both',
        'fade-in':       'fade-in 400ms ease both',
        'scale-in':      'scale-in 400ms cubic-bezier(.16,1,.3,1) both',
        'pulse-ring':    'pulse-ring 2s ease-in-out infinite',
        'marquee':       'marquee 28s linear infinite',
        'spin-slow':     'spin-slow 18s linear infinite',
        'mesh-shift':    'mesh-shift 18s ease-in-out infinite',
      },
      keyframes: {
        'fade-up':    { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'fade-in':    { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'scale-in':   { '0%': { opacity: '0', transform: 'scale(0.92)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        'pulse-ring': { '0%,100%': { boxShadow: '0 0 0 0 rgba(124,58,237,0.6)' }, '50%': { boxShadow: '0 0 0 12px rgba(124,58,237,0)' } },
        'marquee':    { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'spin-slow':  { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
        'mesh-shift': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%':     { transform: 'translate(20px,-30px) scale(1.1)' },
          '66%':     { transform: 'translate(-30px,20px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
