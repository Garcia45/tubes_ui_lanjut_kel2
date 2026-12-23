/** @type {import('tailwindcss').Config} */

// Nilai warna ada di src/assets/main.css sebagai CSS variable, supaya mode terang dan gelap
// cukup diatur di satu tempat. Acuan lengkapnya: DESIGN.md.
const condensed = ['"Sofia Sans Extra Condensed"', '"Archivo Narrow"', '"Arial Narrow"', 'sans-serif']

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: condensed,
        sans: ['"Sofia Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        page: 'var(--page)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-hover': 'var(--ink-hover)',
        idle: 'var(--idle)',
        'idle-box': 'var(--idle-box)',
        'idle-figure': 'var(--idle-figure)',
        figure: 'var(--figure)'
      },
      fontSize: {
        small: ['1rem', '1.5'],
        body: ['1.125rem', '1.5'],
        'body-lg': ['1.25rem', '1.5'],
        lead: ['clamp(1.25rem, 1.1rem + 0.4vw, 1.4rem)', '1.4'],
        bio: ['clamp(1.375rem, 1.2rem + 0.5vw, 1.6rem)', '1.4'],
        'heading-md': ['2.125rem', '1.05'],
        'heading-lg': ['clamp(2.5rem, 2.3rem + 0.7vw, 3rem)', '1'],
        role: ['clamp(2.25rem, 1.9rem + 1.5vw, 3.25rem)', '1'],
        band: ['clamp(3rem, 2.5rem + 1.8vw, 4.25rem)', '0.95'],
        member: ['clamp(3.25rem, 2.1rem + 4vw, 6rem)', '0.92'],
        title: ['clamp(3.25rem, 2rem + 4.6vw, 6.5rem)', '0.95'],
        project: ['clamp(3.25rem, 2rem + 5vw, 7rem)', '0.95']
      },
      spacing: {
        margin: 'var(--margin)'
      },
      borderRadius: {
        control: '4px'
      },
      maxWidth: {
        content: '1600px'
      }
    }
  },
  plugins: []
}
