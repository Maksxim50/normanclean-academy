// Petit "hook" React qui garde une valeur synchronisee avec le localStorage
// du navigateur. Ainsi, les favoris et le mode sombre sont memorises meme
// apres avoir ferme l'onglet.
import { useState, useEffect } from 'react'

export function useLocalStorage(key, initialValue) {
  // On lit la valeur deja enregistree (si elle existe) au premier affichage.
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  // A chaque changement, on reecrit dans le localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // En navigation privee, l'ecriture peut echouer : on ignore l'erreur.
    }
  }, [key, value])

  return [value, setValue]
}
