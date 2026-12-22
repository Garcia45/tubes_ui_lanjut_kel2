/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Newsreader"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        paper: '#F6F4EF',
        cardstock: '#FFFFFF',
        stonewarm: '#ECE8DF',
        ink: '#161614',
        muted: '#5C5852',
        rule: '#DDD8CE',
        obsidian: '#111110',
        folio: '#191917',
        surfaceDark: '#23221F',
        chalk: '#F2EFE9',
        pewter: '#A5A096',
        ruleDark: '#2C2B27',
        accent: {
          DEFAULT: '#C84B31',
          hover: '#A83B24',
          soft: '#FBECE8',
          dark: '#E5694E',
          darkHover: '#F07E65',
          darkSoft: '#2E1B16'
        },
        pine: {
          DEFAULT: '#1F6F54',
          soft: '#E7F3EE',
          dark: '#4CC396',
          darkSoft: '#162821'
        },
        crimson: {
          DEFAULT: '#B42318',
          soft: '#FDECEB',
          dark: '#F4766B',
          darkSoft: '#2D1716'
        }
      },
      borderRadius: {
        card: '12px'
      },
      boxShadow: {
        lift: '0 8px 24px -10px rgba(22, 22, 20, 0.14)',
        liftDark: '0 10px 28px -10px rgba(0, 0, 0, 0.55)'
      }
    }
  },
  plugins: []
}
