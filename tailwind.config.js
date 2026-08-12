/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#070709',
          secondary: '#0E0E12',
          card: '#14141A',
          hover: '#1A1A22',
          light: '#22222E'
        },
        gold: {
          400: '#FCD34D',
          500: '#EAB308',
          accent: '#D4AF37',
          glow: 'rgba(212, 175, 55, 0.15)'
        },
        editorial: {
          light: '#F8FAFC',
          muted: '#94A3B8',
          dark: '#64748B',
          line: '#1E293B'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em'
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
