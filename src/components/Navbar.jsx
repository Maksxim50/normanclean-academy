import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { GraduationCap, Home, PlusCircle, HelpCircle, Heart, Menu, X } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

// Liens de navigation principaux de l'application.
const NAV_LINKS = [
  { to: '/', label: 'Accueil', icon: Home, end: true },
  { to: '/ajouter', label: 'Ajouter un tutoriel', icon: PlusCircle },
  { to: '/aide', label: 'Aide', icon: HelpCircle },
]

export default function Navbar() {
  const { favorites } = useFavorites()
  const [open, setOpen] = useState(false) // menu mobile ouvert ou non

  // Style des liens : la page active est mise en valeur.
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-brand-50 text-brand-600 dark:bg-navy-800 dark:text-brand-300'
        : 'text-navy-600 hover:bg-navy-50 dark:text-navy-200 dark:hover:bg-navy-800'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/80 backdrop-blur-lg dark:border-navy-800 dark:bg-navy-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-brand-500 text-white shadow-card">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-navy-900 dark:text-white">
            Normanclean <span className="text-brand-500">Academy</span>
          </span>
        </Link>

        {/* Liens (ordinateur) */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              <link.icon className="h-4 w-4" />
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Actions a droite */}
        <div className="flex items-center gap-2">
          {/* Compteur de favoris */}
          {favorites.length > 0 && (
            <span className="hidden items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-600 sm:flex dark:bg-navy-800 dark:text-brand-300">
              <Heart className="h-4 w-4 fill-brand-500 text-brand-500" />
              {favorites.length}
            </span>
          )}
          <ThemeToggle />

          {/* Bouton menu (mobile) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-navy-200 text-navy-700 md:hidden dark:text-navy-100 dark:ring-navy-700"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu deroulant (mobile) */}
      {open && (
        <div className="border-t border-navy-100 bg-white px-4 py-3 md:hidden dark:border-navy-800 dark:bg-navy-950">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
