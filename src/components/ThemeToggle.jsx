import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

// Bouton rond pour basculer entre le mode clair et le mode sombre.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={isDark ? 'Mode clair' : 'Mode sombre'}
      className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-navy-200 text-navy-700
                 transition hover:bg-navy-50 dark:text-navy-100 dark:ring-navy-700 dark:hover:bg-navy-800"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
