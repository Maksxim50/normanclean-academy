import { LayoutGrid } from 'lucide-react'
import { CATEGORIES } from '../lib/constants.js'

// Liste de boutons "puce" pour filtrer par categorie.
// La categorie active est mise en valeur. Cliquer sur "Toutes" remet a zero.
export default function CategoryFilter({ active, onChange, counts = {} }) {
  const baseChip =
    'chip border transition-all duration-200 hover:-translate-y-0.5'

  return (
    <div className="flex flex-wrap gap-2">
      {/* Bouton "Toutes les categories" */}
      <button
        type="button"
        onClick={() => onChange('')}
        className={`${baseChip} ${
          active === ''
            ? 'border-transparent bg-gradient-to-r from-violet-600 to-brand-500 text-white shadow-card'
            : 'border-navy-200 bg-white text-navy-700 hover:border-brand-300 dark:border-navy-700 dark:bg-navy-900 dark:text-navy-100'
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        Toutes
      </button>

      {CATEGORIES.map((cat) => {
        const Icon = cat.icon
        const isActive = active === cat.id
        const count = counts[cat.id]
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(isActive ? '' : cat.id)}
            className={`${baseChip} ${
              isActive
                ? 'border-transparent bg-gradient-to-r from-violet-600 to-brand-500 text-white shadow-card'
                : 'border-navy-200 bg-white text-navy-700 hover:border-brand-300 dark:border-navy-700 dark:bg-navy-900 dark:text-navy-100'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {cat.label}
            {typeof count === 'number' && (
              <span
                className={`ml-1 rounded-full px-1.5 text-[10px] font-bold ${
                  isActive ? 'bg-white/25 text-white' : 'bg-navy-100 text-navy-500 dark:bg-navy-800 dark:text-navy-300'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
