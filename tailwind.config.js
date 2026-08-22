/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: '#04060a',
          bg: '#070a13',
          navy: '#0c1427',
          card: '#111b33',
          cardHover: '#162343',
          border: 'rgba(0, 240, 255, 0.15)',
          borderViolet: 'rgba(139, 92, 246, 0.2)',
          cyan: {
            DEFAULT: '#00f0ff',
            dim: '#00bcd4',
            dark: '#0891b2',
            glow: 'rgba(0, 240, 255, 0.4)',
          },
          violet: {
            DEFAULT: '#8b5cf6',
            light: '#a78bfa',
            dark: '#6d28d9',
            glow: 'rgba(139, 92, 246, 0.35)',
          },
          danger: {
            DEFAULT: '#f43f5e',
            dark: '#be123c',
            glow: 'rgba(244, 63, 94, 0.35)',
          },
          amber: {
            DEFAULT: '#f59e0b',
            light: '#fbbf24',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px rgba(0, 240, 255, 0.25)',
        'glow-cyan-sm': '0 0 10px rgba(0, 240, 255, 0.2)',
        'glow-violet': '0 0 25px rgba(139, 92, 246, 0.25)',
        'glow-danger': '0 0 20px rgba(244, 63, 94, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      },
    },
  },
  plugins: [],
}
