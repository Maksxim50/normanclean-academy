import { SlidersHorizontal, RotateCcw } from 'lucide-react'
import { LEVELS, CONTENT_TYPES } from '../lib/constants.js'

// Filtres secondaires : par NIVEAU et par TYPE de contenu.
// Deux listes deroulantes simples, faciles a utiliser sur mobile.
export default function Filters({ level, type, onLevelChange, onTypeChange, onReset, showReset }) {
  const selectClass =
    'rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-medium text-navy-700 ' +
    'transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ' +
    'dark:border-navy-700 dark:bg-navy-900 dark:text-navy-100'

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-navy-300">
        <SlidersHorizontal className="h-4 w-4" />
        Filtres
      </span>

      <select
        value={level}
        onChange={(e) => onLevelChange(e.target.value)}
        aria-label="Filtrer par niveau"
        className={selectClass}
      >
        <option value="">Tous les niveaux</option>
        {LEVELS.map((l) => (
          <option key={l.id} value={l.id}>
            {l.label}
          </option>
        ))}
      </select>

      <select
        value={type}
        onChange={(e) => onTypeChange(e.target.value)}
        aria-label="Filtrer par type de contenu"
        className={selectClass}
      >
        <option value="">Tous les types</option>
        {CONTENT_TYPES.map((t) => (
          <option key={t.id} value={t.id}>
            {t.label}
          </option>
        ))}
      </select>

      {showReset && (
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <RotateCcw className="h-4 w-4" />
          Reinitialiser
        </button>
      )}
    </div>
  )
}
