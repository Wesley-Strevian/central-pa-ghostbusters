import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sanity/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#05060A',
        surface: '#0B0D14',
        elevated: '#11141D',
        border: '#1E2230',
        foreground: '#F5F5F7',
        muted: '#9AA0B4',
        // Ghostbusters theme palette
        proton: {
          50: '#FFF5E5',
          100: '#FFE8BF',
          200: '#FFD17A',
          300: '#FFB83D',
          400: '#FFA00A',
          500: '#F08A00', // primary proton orange
          600: '#C46D00',
          700: '#8F4F00',
          800: '#5B3200',
          900: '#2D1700',
        },
        ecto: {
          50: '#E8FFF3',
          100: '#B9FFDC',
          200: '#7CFFBE',
          300: '#3DFF9E',
          400: '#00F581', // slime/ecto green
          500: '#00C266',
          600: '#008E4A',
          700: '#005A2F',
          800: '#003319',
          900: '#001A0C',
        },
        danger: {
          500: '#FF2D2D',
          600: '#C90000',
          700: '#8B0000',
        },
        gold: '#FFD84D',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-orbitron)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        'hero-radial':
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,245,129,0.18), transparent 60%), radial-gradient(ellipse 60% 50% at 80% 20%, rgba(240,138,0,0.12), transparent 60%)',
        'noise':
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.08 0'/></filter><rect width='120' height='120' filter='url(%23n)'/></svg>\")",
      },
      keyframes: {
        'ghost-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        'proton-pulse': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'glitch': {
          '0%, 100%': { transform: 'translate(0)' },
          '10%': { transform: 'translate(-1px, 1px)' },
          '20%': { transform: 'translate(1px, -1px)' },
          '30%': { transform: 'translate(-1px, -1px)' },
          '40%': { transform: 'translate(1px, 1px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        // Emergency-light pulse — sharp on/off with short hold.
        'light-flash': {
          '0%, 45%, 100%': { opacity: '0.15', transform: 'scale(0.9)' },
          '15%, 30%': { opacity: '1', transform: 'scale(1.15)' },
        },
        // Headlight — softer breathing beam.
        'headlight-glow': {
          '0%, 100%': { opacity: '0.55', transform: 'scaleX(0.95)' },
          '50%': { opacity: '1', transform: 'scaleX(1.08)' },
        },
        // Ecto-1 idle — tiny vertical jitter like the engine is running.
        'ecto-idle': {
          '0%, 100%': { transform: 'translateY(0) rotate(-0.4deg)' },
          '50%': { transform: 'translateY(-2px) rotate(0.4deg)' },
        },
        // Slimer body squish — subtle goo wobble.
        'slime-wobble': {
          '0%, 100%': { transform: 'scale(1, 1)' },
          '50%': { transform: 'scale(1.03, 0.97)' },
        },
        // Drool drop — falls and fades.
        'drool': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '15%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { transform: 'translateY(60px) scale(0.6)', opacity: '0' },
        },
        // Eye blink — brief vertical squash of an overlay.
        'blink': {
          '0%, 92%, 100%': { transform: 'scaleY(0)', opacity: '0' },
          '94%, 98%': { transform: 'scaleY(1)', opacity: '1' },
        },
        // Eerie flicker — intermittent dim.
        'flicker': {
          '0%, 100%': { opacity: '0.9' },
          '50%': { opacity: '0.68' },
          '52%': { opacity: '0.98' },
          '54%': { opacity: '0.72' },
          '56%': { opacity: '1' },
        },
        // Frost shiver — for ice demons.
        'shiver': {
          '0%, 100%': { transform: 'translate(0,0)' },
          '25%': { transform: 'translate(-0.8px, 0.6px)' },
          '50%': { transform: 'translate(0.6px, -0.6px)' },
          '75%': { transform: 'translate(-0.4px, 0.4px)' },
        },
        // PKE wing ping — rapid rise to full alert, then relax.
        'pke-ping': {
          '0%, 70%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.6' },
          '35%': { transform: 'translateY(-4px) scale(1.15)', opacity: '1' },
        },
      },
      animation: {
        'ghost-float': 'ghost-float 6s ease-in-out infinite',
        'proton-pulse': 'proton-pulse 2.4s ease-in-out infinite',
        'scanline': 'scanline 4s linear infinite',
        'glitch': 'glitch 300ms ease-in-out',
        'fade-up': 'fade-up 600ms ease-out forwards',
        'marquee': 'marquee 40s linear infinite',
        'shimmer': 'shimmer 2.4s linear infinite',
        'light-flash': 'light-flash 1s ease-in-out infinite',
        'headlight-glow': 'headlight-glow 2.4s ease-in-out infinite',
        'ecto-idle': 'ecto-idle 2.4s ease-in-out infinite',
        'slime-wobble': 'slime-wobble 3.2s ease-in-out infinite',
        'drool': 'drool 3.6s ease-in infinite',
        'blink': 'blink 5.5s ease-in-out infinite',
        'flicker': 'flicker 4s ease-in-out infinite',
        'shiver': 'shiver 180ms linear infinite',
        'pke-ping': 'pke-ping 1.4s ease-in-out infinite',
      },
      boxShadow: {
        'proton-glow': '0 0 40px rgba(240,138,0,0.35), 0 0 80px rgba(240,138,0,0.15)',
        'ecto-glow': '0 0 40px rgba(0,245,129,0.35), 0 0 80px rgba(0,245,129,0.18)',
        'card': '0 1px 0 rgba(255,255,255,0.04) inset, 0 10px 40px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
