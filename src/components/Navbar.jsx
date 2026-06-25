import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { GraduationCap, Home, PlusCircle, HelpCircle, Heart, Menu, X } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const NAV_LINKS = [
  { to: '/', label: 'Accueil', icon: Home, end: true },
  { to: '/ajouter', label: 'Ajouter un tutoriel', icon: PlusCircle },
  { to: '/aide', label: 'Aide', icon: HelpCircle },
]

export default function Navbar() {
  const { favorites } = useFavorites()
  const [open, setOpen] = useState(false)

  // Liens : page active = texte encre + soulignement accent de 2px (style Linear/Stripe).
  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 border-b-2 py-1 text-sm font-medium transition ${
      isActive
        ? 'border-brand-600 text-navy-900 dark:border-brand-500 dark:text-white'
        : 'border-transparent text-navy-500 hover:text-navy-900 dark:text-navy-400 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-navy-200 bg-navy-50/80 backdrop-blur-lg dark:border-navy-800 dark:bg-navy-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white dark:bg-brand-500 dark:text-navy-950">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-navy-900 dark:text-white">
            Normanclean Academy
          </span>
        </Link>

        {/* Liens (ordinateur) */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              <link.icon className="h-4 w-4" />
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Actions a droite */}
        <div className="flex items-center gap-2">
          {favorites.length > 0 && (
            <span className="hidden items-center gap-1.5 rounded-full border border-navy-200 px-3 py-1 text-sm font-medium text-navy-600 sm:flex dark:border-navy-700 dark:text-navy-300">
              <Heart className="h-4 w-4 fill-brand-600 text-brand-600 dark:fill-brand-400 dark:text-brand-400" />
              {favorites.length}
            </span>
          )}
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-lg ring-1 ring-navy-200 text-navy-700 md:hidden dark:text-navy-100 dark:ring-navy-700"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu deroulant (mobile) */}
      {open && (
        <div className="border-t border-navy-200 bg-navy-50 px-4 py-3 md:hidden dark:border-navy-800 dark:bg-navy-950">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'text-navy-600 hover:bg-navy-100 dark:text-navy-300 dark:hover:bg-navy-800'
                  }`
                }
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
