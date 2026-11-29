/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', '"Segoe UI"', 'system-ui', 'sans-serif'],
        display: ['Figtree', '"Segoe UI"', 'system-ui', 'sans-serif'],
        serif: ['Figtree', '"Segoe UI"', 'system-ui', 'sans-serif'],
        // Labels and counters share the site face; only code blocks keep a true monospace.
        mono: ['Figtree', '"Segoe UI"', 'system-ui', 'sans-serif'],
        code: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        primary: 'var(--color-text-primary)',
        secondary: 'var(--color-text-secondary)',
        bgPrimary: 'var(--color-bg-primary)',
        bgSecondary: 'var(--color-bg-secondary)',
        // Cool zinc text scale with a violet cast: 400 is secondary copy, 500 is tertiary/meta.
        neutral: {
          50: '#f6f6fa',
          100: '#ececf3',
          200: '#dcdce7',
          300: '#c6c6d4',
          400: '#a9a9bc',
          500: '#80809a',
          600: '#62627a',
          700: '#46465a',
          800: '#2b2b38',
          900: '#1c1c26',
          950: '#121219',
        },
        // Surfaces: DEFAULT is the canvas, 800 a raised card, 700 its hover state.
        ink: {
          DEFAULT: '#09090c',
          950: '#050507',
          900: '#09090c',
          850: '#0e0e14',
          800: '#13131b',
          700: '#1b1b26',
          600: '#252533',
          500: '#313142',
        },
        bone: {
          DEFAULT: '#f5f5fa',
          muted: '#e3e3ee',
        },
        accent: 'rgb(var(--accent) / <alpha-value>)',
        periwinkle: '#a5b4fc',
        violet: '#8b5cf6',
        coral: '#f472b6',
        mint: '#67e8f9',
      },
      borderRadius: {
        card: '14px',
      },
      letterSpacing: {
        label: '0.04em',
        display: '-0.03em',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      keyframes: {
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        cue: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        'fill-x': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        wave: 'wave 1.2s ease-in-out infinite',
        blink: 'blink 1s steps(1) infinite',
        'fill-x': 'fill-x 7s linear forwards',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
