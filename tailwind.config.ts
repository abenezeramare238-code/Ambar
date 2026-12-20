import type { Config } from 'tailwindcss';

// Token names are kept (ruby / sunny / natural) so every component restyles from here.
// ruby   = coral primary   | sunny = peach accent   | natural = warm blush-beige borders & canvas
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: { DEFAULT: '#D93D31', hover: '#BF3025' },
        sunny: { DEFAULT: '#F4A582', soft: '#FDEBE1' },
        natural: { DEFAULT: '#EBDCD0', light: '#FDF6EE' },
        ivory: '#FFFDFA',
        espresso: '#1F1A19',
        leaf: '#3FA66A',
        tint: { peach: '#FDEBD3', rose: '#FDE0DC', sage: '#E3EFE3', blush: '#FBDDE0', lilac: '#EDE2EE' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        amharic: ['var(--font-amharic)', 'var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
