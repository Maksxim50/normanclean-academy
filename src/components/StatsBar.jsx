import { Fragment } from 'react'
import { CATEGORIES } from '../lib/constants.js'

// Statistiques en bandeau : grands chiffres separes par de fines barres
// verticales (style editorial, plat, sans icones dans des cercles).
export default function StatsBar({ tutorials }) {
  const stats = [
    { value: tutorials.length, label: 'Tutoriels' },
    { value: CATEGORIES.length, label: 'Categories' },
    { value: tutorials.filter((t) => t.type === 'video').length, label: 'Videos' },
    { value: tutorials.filter((t) => t.type === 'pdf').length, label: 'Documents PDF' },
  ]

  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-xl border border-navy-200 bg-white px-6 py-5 dark:border-navy-700 dark:bg-navy-900 sm:gap-x-12">
      {stats.map((stat, i) => (
        <Fragment key={stat.label}>
          {i > 0 && <span className="hidden h-9 w-px bg-navy-200 dark:bg-navy-700 sm:block" />}
          <div>
            <div className="font-display text-2xl font-semibold tabular-nums text-navy-900 dark:text-white">
              {stat.value}
            </div>
            <div className="mt-0.5 text-xs font-medium text-navy-500 dark:text-navy-400">{stat.label}</div>
          </div>
        </Fragment>
      ))}
    </div>
  )
}
