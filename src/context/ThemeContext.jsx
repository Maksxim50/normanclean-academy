// ============================================================
//  Gestion du theme clair / sombre
//  ------------------------------------------------------------
//  Fournit le theme courant a toute l'application et une fonction
//  pour basculer entre clair et sombre. Le choix est memorise.
// ============================================================
import { createContext, useContext, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('shiva-theme', 'light')

  // On ajoute ou retire la classe "dark" sur la page selon le theme.
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Raccourci pour utiliser le theme dans n'importe quel composant.
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme doit etre utilise dans un ThemeProvider')
  return context
}
