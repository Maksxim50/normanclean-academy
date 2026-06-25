// Point d'entree de l'application.
// Ce fichier "branche" React sur la page index.html et affiche <App />.
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import './index.css'

// On utilise HashRouter (adresses du type .../#/tutoriel/xxx).
// C'est le choix le plus simple et le plus fiable pour un hebergement
// gratuit (GitHub Pages / Cloudflare Pages) : aucune page d'erreur 404
// lorsqu'on rafraichit ou qu'on partage un lien.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </FavoritesProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
