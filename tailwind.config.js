/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './assets/js/**/*.js'],
  ...({
  theme: {
    extend: {
      colors: {
        canvas: '#FAF8F5',
        'canvas-warm': '#F3EFEA',
        card: '#FFFFFF',
        ink: '#1F242D',
        'ink-muted': '#5D6574',
        'sand-border': '#E6E1D6',
        'sand-border-subtle': '#EFECE6',
        terracotta: '#C26447',
        'terracotta-dark': '#A85035',
        'terracotta-light': '#F8ECE7',
        sage: '#2F5E48',
        'sage-light': '#EBF2EE',
        'sage-dark': '#234F3A',
        clay: '#96432A'
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Hanken Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  }
})
};
