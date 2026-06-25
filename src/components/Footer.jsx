import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

// Pied de page simple et rassurant.
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-navy-100 bg-white dark:border-navy-800 dark:bg-navy-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white dark:bg-brand-500 dark:text-navy-950">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold text-navy-700 dark:text-navy-200">
            Normanclean Academy — Catalogue de formation interne
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm text-navy-500 dark:text-navy-300">
          <Link to="/" className="hover:text-brand-600">Catalogue</Link>
          <Link to="/ajouter" className="hover:text-brand-600">Ajouter</Link>
          <Link to="/aide" className="hover:text-brand-600">Aide</Link>
        </div>
      </div>
      <div className="pb-6 text-center text-xs text-navy-400">
        Outil interne a destination des agences. Donnees fictives d'exemple.
      </div>
    </footer>
  )
}
