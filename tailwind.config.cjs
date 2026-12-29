/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Colour roles for the page templates, defined in src/library/theme.css
      colors: {
        tpl: {
          canvas: 'rgb(var(--tpl-canvas) / <alpha-value>)',
          surface: 'rgb(var(--tpl-surface) / <alpha-value>)',
          muted: 'rgb(var(--tpl-muted) / <alpha-value>)',
          border: 'rgb(var(--tpl-border) / <alpha-value>)',
          text: 'rgb(var(--tpl-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--tpl-text-muted) / <alpha-value>)',
          accent: 'rgb(var(--tpl-accent) / <alpha-value>)',
          'on-accent': 'rgb(var(--tpl-on-accent) / <alpha-value>)',
          danger: 'rgb(var(--tpl-danger) / <alpha-value>)',
          scrim: 'rgb(var(--tpl-scrim))',
        },
      },
      screens: {
        'print': { 'raw': 'print' },
      },
      animation: {
        'random-walk-fast': 'randomwalk 8s ease infinite',
      },
      keyframes: {
        randomwalk: {
          '0%, 100%': { transform: 'translate(0px, 0px)' },
          '33%': { transform: 'translate(30%,5%)' },
          '66%': { transform: 'translate(14%,-16%)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(at center center, var(--tw-gradient-stops))',
        'gradient-radial-at-b': 'radial-gradient(at bottom , var(--tw-gradient-stops))',
      },
      transitionProperty: {
        'height': 'height'
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],
};
