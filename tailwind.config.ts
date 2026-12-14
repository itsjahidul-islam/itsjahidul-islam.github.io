import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { bg: '#1E1C19', card: '#2B2826', tx: '#E8E3DA', mut: '#A8A195', sage: '#9CAF88', sand: '#C4A77D' },
    fontFamily: { sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'] } } },
  plugins: [],
} satisfies Config;
