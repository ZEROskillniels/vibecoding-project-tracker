/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,mdx}',
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#451A37',
          berry: '#8A315D',
          glow: '#A84372',
          accent: '#DDF47A',
        },
        surface: {
          page: '#F7F2F1',
          column: '#F1E8EB',
          card: '#FFFCFA',
          border: '#D9C9D1',
          control: '#8B7481',
        },
        ink: {
          DEFAULT: '#211923',
          muted: '#635460',
          inverse: '#FFF9F7',
        },
        type: {
          feature: '#31592D',
          bug: '#7C2C59',
        },
        due: {
          safe: '#395746',
          warning: '#62530C',
          overdue: '#8C2141',
          neutral: '#5C5058',
        },
      },
      backgroundImage: ({ theme }) => ({
        project: `radial-gradient(ellipse at 99% 118%, ${theme('colors.brand.glow')} 0%, transparent 56%), linear-gradient(120deg, ${theme('colors.brand.primary')} 16%, ${theme('colors.brand.berry')} 100%)`,
      }),
      fontFamily: {
        sans: ['var(--font-geist-sans, Geist)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono, "Geist Mono")', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['3.0518rem', { lineHeight: '1.08', letterSpacing: '-0.045em' }],
        'page-title': ['2.4414rem', { lineHeight: '1.12' }],
        'panel-title': ['1.5625rem', { lineHeight: '1.24' }],
        'column-title': ['1.25rem', { lineHeight: '1.30' }],
        body: ['1rem', { lineHeight: '1.50' }],
        meta: ['0.8rem', { lineHeight: '1.40' }],
      },
      borderRadius: {
        header: '1.75rem',
        dialog: '1.5rem',
        card: '1.125rem',
        control: '0.75rem',
      },
    },
  },
  plugins: [],
};
