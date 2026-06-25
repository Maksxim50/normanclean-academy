/** @type {import('tailwindcss').Config} */

// Configuration de Tailwind CSS (le systeme de design / les couleurs).
// C'est ici que sont definies les couleurs "maison" de Normanclean Academy.
// Vous pouvez changer les codes couleur (#xxxxxx) pour adapter la charte.
export default {
  // On active le mode sombre via une classe "dark" ajoutee sur la page.
  darkMode: 'class',

  // Fichiers que Tailwind doit analyser pour generer les styles.
  content: ['./index.html', './src/**/*.{js,jsx}'],

  theme: {
    extend: {
      // Police de caracteres moderne (chargee dans index.html).
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },

      colors: {
        // Bleu fonce "premium" : utilise pour le fond sombre et les titres.
        navy: {
          50: '#f1f4fb',
          100: '#e1e8f6',
          200: '#c3d0ec',
          300: '#9bb0de',
          400: '#6b86cb',
          500: '#4a64b8',
          600: '#394e9b',
          700: '#2f3f7e',
          800: '#1f2a55',
          900: '#141b3a',
          950: '#0b1024',
        },
        // Rose / violet : la touche "Normanclean" rappelee partout dans l'interface.
        brand: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        // Violet d'appui pour les degrades.
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },

      // Coins arrondis "doux" pour un rendu moderne (cartes, boutons).
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },

      // Ombres legeres pour faire "flotter" les cartes.
      boxShadow: {
        card: '0 4px 20px -4px rgba(20, 27, 58, 0.10)',
        'card-hover': '0 12px 32px -8px rgba(20, 27, 58, 0.22)',
      },

      // Petite animation d'apparition des cartes.
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease-out both',
      },
    },
  },

  plugins: [],
}
