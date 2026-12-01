/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '750px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        brand: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#dc0201',
          600: '#b90201',
          700: '#990201',
          800: '#7f0302',
          900: '#610403',
          950: '#3b0202',
          soft: '#fffbeb',
          ink: '#09090b',
          'ink-2': '#27272a',
          mute: '#71717a',
          hairline: '#e4e4e7',
          surface: '#ffffff',
          sale: '#dc0201',
          accent: '#fdd001'
        },
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#dc0201',
          600: '#b90201',
          700: '#990201',
          800: '#7f0302',
          900: '#610403',
          950: '#3b0202',
        },
        accent: {
          50: '#fffdf0',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#fdd001',
          500: '#eab308',
          600: '#ca8a04',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      borderRadius: {
        'card': '14px',
        'tile': '20px'
      }
    },
  },
  plugins: [],
}
