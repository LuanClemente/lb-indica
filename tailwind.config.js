/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink:   '#ff2d9b',
          cyan:   '#00e5ff',
          orange: '#ff6a00',
          yellow: '#ffe600',
          purple: '#a855f7',
          green:  '#00ff88',
        },
        dark: {
          50:  '#f0f0f0',
          100: '#d0d0d0',
          200: '#a0a0a0',
          300: '#707070',
          400: '#505050',
          500: '#3a3a3a',
          600: '#2a2a2a',
          700: '#1e1e1e',
          800: '#141414',
          900: '#0a0a0a',
          950: '#050505',
        }
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
        mono:    ['"Fira Code"', 'monospace'],
      },
      animation: {
        'fade-in':        'fadeIn 0.7s ease forwards',
        'slide-up':       'slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-in-right': 'slideInRight 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'float':          'float 7s ease-in-out infinite',
        'float-delayed':  'float 7s ease-in-out 2s infinite',
        'float-slow':     'float 10s ease-in-out 1s infinite',
        'spin-slow':      'spin 20s linear infinite',
        'pulse-glow':     'pulseGlow 3s ease-in-out infinite',
        'shimmer':        'shimmer 3s ease-in-out infinite',
        'orbit':          'orbit 12s linear infinite',
      },
      keyframes: {
        fadeIn:      { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp:     { '0%': { opacity: 0, transform: 'translateY(30px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        slideInRight:{ '0%': { opacity: 0, transform: 'translateX(30px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        float:       { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-18px) rotate(3deg)' } },
        pulseGlow:   { '0%,100%': { opacity: 0.4 }, '50%': { opacity: 1 } },
        shimmer:     { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
        orbit:       { '0%': { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' }, '100%': { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' } },
      },
      backgroundImage: {
        'gradient-radial':  'radial-gradient(var(--tw-gradient-stops))',
        'neon-gradient':    'linear-gradient(135deg, #ff2d9b, #a855f7, #00e5ff)',
        'neon-shimmer':     'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
        'mesh-gradient':    'radial-gradient(at 40% 20%, #ff2d9b22 0px, transparent 50%), radial-gradient(at 80% 0%, #a855f722 0px, transparent 50%), radial-gradient(at 0% 50%, #00e5ff22 0px, transparent 50%), radial-gradient(at 80% 50%, #ff6a0022 0px, transparent 50%), radial-gradient(at 0% 100%, #a855f722 0px, transparent 50%)',
      },
      boxShadow: {
        'neon-pink':   '0 0 20px rgba(255,45,155,0.5), 0 0 60px rgba(255,45,155,0.2)',
        'neon-cyan':   '0 0 20px rgba(0,229,255,0.5), 0 0 60px rgba(0,229,255,0.2)',
        'neon-orange': '0 0 20px rgba(255,106,0,0.5), 0 0 60px rgba(255,106,0,0.2)',
        'neon-purple': '0 0 20px rgba(168,85,247,0.5), 0 0 60px rgba(168,85,247,0.2)',
        'glass':       '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
    },
  },
  plugins: [],
}
