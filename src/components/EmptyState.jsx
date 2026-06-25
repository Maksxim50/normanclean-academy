import { SearchX } from 'lucide-react'

// Message affiche quand aucun tutoriel ne correspond a la recherche/aux filtres.
export default function EmptyState({
  title = 'Aucun resultat',
  message = 'Essayez de modifier votre recherche ou de retirer un filtre.',
  action,
}) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
        <SearchX className="h-7 w-7" />
      </span>
      <h3 className="text-lg font-semibold text-navy-900 dark:text-white">{title}</h3>
      <p className="max-w-sm text-sm text-navy-500 dark:text-navy-300">{message}</p>
      {action}
    </div>
  )
}
