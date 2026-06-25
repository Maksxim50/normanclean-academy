// ============================================================
//  Gestion des favoris
//  ------------------------------------------------------------
//  Garde la liste des identifiants de tutoriels mis en favori.
//  Cette liste est partagee par toute l'application et memorisee
//  dans le navigateur (localStorage).
// ============================================================
import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  // favorites = tableau d'identifiants, ex : ["rec-001", "fac-002"]
  const [favorites, setFavorites] = useLocalStorage('shiva-favorites', [])

  const isFavorite = (id) => favorites.includes(id)

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    )
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites doit etre utilise dans un FavoritesProvider')
  return context
}
