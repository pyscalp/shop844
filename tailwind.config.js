/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e0f2f2',
          100: '#b3e0e0',
          200: '#80cccc',
          300: '#4dadaa',
          400: '#269996',
          500: '#008080', // Main brand color (Teal/Turquoise)
          600: '#006666',
          700: '#004d4d',
          800: '#003333',
          900: '#001a1a',
        },
        accent: {
          50: '#fffbe6',
          100: '#fff7b3',
          200: '#fff280',
          300: '#ffed4d',
          400: '#ffe81a',
          500: '#ffe000', // Accent color (Bright Yellow/Gold)
          600: '#ccb300',
          700: '#998600',
          800: '#665a00',
          900: '#332d00',
        },
        dark: '#2d3748', // Dark text/background
        light: '#f7fafc', // Light background
        gray: {
          100: '#f7fafc',
          200: '#edf2f7',
          300: '#e2e8f0',
          400: '#cbd5e0',
          500: '#a0aec0',
          600: '#718096',
          700: '#4a5568',
          800: '#2d3748',
          900: '#1a202c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Using a common sans-serif font
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right top, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}