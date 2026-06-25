import { BookOpen, FolderTree, Video, FileText } from 'lucide-react'
import { CATEGORIES } from '../lib/constants.js'

// Petites statistiques affichees en haut de l'accueil :
// nombre de tutoriels, de categories, de videos et de PDF.
export default function StatsBar({ tutorials }) {
  const total = tutorials.length
  const videoCount = tutorials.filter((t) => t.type === 'video').length
  const pdfCount = tutorials.filter((t) => t.type === 'pdf').length

  const stats = [
    { icon: BookOpen, label: 'Tutoriels', value: total },
    { icon: FolderTree, label: 'Categories', value: CATEGORIES.length },
    { icon: Video, label: 'Videos', value: videoCount },
    { icon: FileText, label: 'Documents PDF', value: pdfCount },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="card flex items-center gap-3 p-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-brand-500 text-white">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-2xl font-extrabold leading-none text-navy-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-navy-500 dark:text-navy-300">{stat.label}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
