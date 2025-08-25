import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: '#0b0b0b', card: '#121212', neon: '#b2ff00', muted: '#a1a1aa', text: '#eaeaea' },
      boxShadow: { soft: '0 10px 30px rgba(0,0,0,.25)' },
    },
  },
  plugins: [],
} satisfies Config;
