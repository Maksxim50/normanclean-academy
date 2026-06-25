/** @type {import('tailwindcss').Config} */

// Systeme de design "Clair & epure" (style logiciel pro type Linear / Stripe).
// Palette : neutres "encre" (navy) + UN seul accent vert sapin (brand).
// Pour reteinter tout le site, changez simplement l'accent (brand) ci-dessous.
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],

  theme: {
    extend: {
      // Titres : Geist (du caractere, geometrique). Texte : Inter (lisibilite).
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },

      colors: {
        // Neutres "encre" : du fond clair (#F7F8F8) au texte presque noir (#121817).
        navy: {
          50: '#f7f8f8',
          100: '#eef0ef',
          200: '#e4e7e6',
          300: '#cdd2d0',
          400: '#9ba3a0',
          500: '#5b6562',
          600: '#434b49',
          700: '#232a28',
          800: '#18201e',
          900: '#121817',
          950: '#0b0f0e',
        },
        // Accent unique : vert sapin "operationnel", serieux et rassurant.
        brand: {
          50: '#e6f4ef',
          100: '#c7e7dd',
          200: '#9bd4c3',
          300: '#5fb9a1',
          400: '#2c9a7e',
          500: '#16a085',
          600: '#0e7c66',
          700: '#0b6353',
          800: '#0a4e43',
          900: '#083d35',
        },
      },

      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },

      // Ombres TRES discretes (hairline + whisper) : la profondeur vient des
      // bordures fines de 1px, pas des ombres ou des lueurs.
      boxShadow: {
        card: '0 1px 2px rgba(14, 19, 17, 0.04)',
        'card-hover': '0 1px 2px rgba(14, 19, 17, 0.05), 0 10px 28px -14px rgba(14, 19, 17, 0.18)',
      },

      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },

  plugins: [],
}
