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
          feature: { DEFAULT: '#31592D', soft: '#E4F0D8' },
          bug: { DEFAULT: '#7C2C59', soft: '#F5E0EC' },
        },
        due: {
          safe: { DEFAULT: '#395746', soft: '#E6EFE8' },
          warning: { DEFAULT: '#62530C', soft: '#FAF1BB' },
          overdue: { DEFAULT: '#8C2141', soft: '#FBE1E7' },
          neutral: { DEFAULT: '#5C5058', soft: '#EEE7EA' },
        },
      },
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
