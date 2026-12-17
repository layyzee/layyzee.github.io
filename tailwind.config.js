/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './projects/**/*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        midnight: '#0F0F18',
        navy: '#33455B',
        navyDeep: '#243142',
        steel: '#486596',
        mist: '#D6E0EA',
        mistLight: '#F4F7FA',
        sand: '#E5DCBD',
        sandLight: '#F7F3E6',
        teal: '#177354',
        ink: '#151B26',
        slateText: '#475569',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
};
