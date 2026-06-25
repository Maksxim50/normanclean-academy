import { Search, X } from 'lucide-react'

// Barre de recherche instantanee, sobre (bordure fine + focus accent).
export default function SearchBar({ value, onChange, placeholder = 'Rechercher un tutoriel, une procedure, un document...' }) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Rechercher"
        className="w-full rounded-xl border border-navy-200 bg-white py-3.5 pl-12 pr-11 text-base
                   text-navy-900 placeholder-navy-400 transition
                   focus:border-brand-500 focus:ring-1 focus:ring-brand-500
                   dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
          className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center
                     rounded-lg text-navy-400 transition hover:bg-navy-100 hover:text-navy-700
                     dark:hover:bg-navy-800"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
