/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:       '#071b3b',
        'navy-light': '#0d2f5c',
        'navy-mid': '#0d2f5c',
        gold:       '#d4a63a',
        'gold2':    '#e6c26a',
        ink:        '#142744',
        muted:      '#5b687a',
        soft:       '#f5f7fa',
        line:       '#e2e8f0',
        cream:      '#F0EBE1',
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'Inter', 'sans-serif'],
        body:    ['var(--font-inter)',   'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
};
