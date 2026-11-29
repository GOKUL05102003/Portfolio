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
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#07090D',
          surface: '#0D1117',
          card: '#121821',
          elevated: '#171F2B',
        },
        stone: {
          paper: '#F6F4EF',
          warm: '#EAE6DD',
          ink: '#0F1419',
          muted: '#57534E',
        },
        cinematic: {
          main: '#07090D',
          navy: '#0D1117',
          card: '#121821',
          teal: '#00E5D4',
          cyan: '#38BDF8',
          text: '#F5F3EE',
          muted: '#94A3B8',
          border: 'rgba(255, 255, 255, 0.08)',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
