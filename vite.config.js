import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuration de Vite (l'outil qui lance et construit le site).
// `base: './'` rend tous les chemins relatifs : le site fonctionne aussi bien
// a la racine (Cloudflare Pages) que dans un sous-dossier (GitHub Pages),
// sans aucune modification a faire de votre part.
export default defineConfig({
  plugins: [react()],
  base: './',
})
