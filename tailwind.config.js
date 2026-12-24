/** @type {import('tailwindcss').Config} */
// Theme: "The Contribution Ledger" (direction 3 of 5, chosen by Ayush).
// Pure white paper, black ink, hairline rules, one ultramarine accent.
// No cards, no shadows, no gradients.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        'bg-deep': '#F4F4F2', // placeholder fills only
        surface: '#FFFFFF',
        'surface-2': '#FAFAF8',
        card: '#FFFFFF',
        ink: '#0A0A0A',
        'ink-2': '#4F4F4A', // body copy (8.4:1 on white)
        'ink-3': '#6B6B66', // labels and metadata (5.3:1 on white)
        'ink-4': '#B5B5AF', // decorative only, never text
        border: '#E3E3E0',
        'border-light': '#EDEDEA',
        accent: '#1F3BFF', // links, ownership bars, focus (6.7:1 on white)
      },
      fontFamily: {
        // "serif" is kept as an alias so older class names still resolve,
        // but the ledger theme uses one family: IBM Plex Sans.
        serif: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: 'none',
        'card-hover': 'none',
        'hero-img': 'none',
        soft: 'none',
        navbar: 'none',
        // The one shadow in the theme: the floating preview on wide screens.
        float: '0 20px 40px -16px rgba(0,0,0,0.35)',
      },
      transitionTimingFunction: {
        ledger: 'cubic-bezier(.22,1,.36,1)',
      },
      screens: {
        // Wide enough for the hover preview to sit beside the ledger.
        wide: '1640px',
      },
    },
  },
  plugins: [],
}
