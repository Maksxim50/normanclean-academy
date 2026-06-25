import { Search, X } from 'lucide-react'

// Grande barre de recherche instantanee.
// `value` et `onChange` sont fournis par la page parente : la liste se filtre
// en temps reel a chaque caractere tape.
export default function SearchBar({ value, onChange, placeholder = 'Rechercher un tutoriel, un mot-cle...' }) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Rechercher"
        className="w-full rounded-full border border-navy-200 bg-white py-4 pl-14 pr-12 text-base
                   text-navy-900 shadow-card placeholder-navy-400 transition
                   focus:border-brand-400 focus:ring-4 focus:ring-brand-100
                   dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500
                   dark:focus:ring-brand-900"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
          className="absolute right-4 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center
                     rounded-full text-navy-400 transition hover:bg-navy-100 hover:text-navy-700
                     dark:hover:bg-navy-800"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
