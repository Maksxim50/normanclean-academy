import { Link } from 'react-router-dom'
import { Clock, Heart, ArrowUpRight } from 'lucide-react'
import { getCategory, getLevel, getContentType } from '../lib/constants.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import Badge from './Badge.jsx'

// Carte de tutoriel "Clair & epure" : plate, bordure fine, accent reserve.
export default function TutorialCard({ tutorial }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const category = getCategory(tutorial.category)
  const level = getLevel(tutorial.level)
  const contentType = getContentType(tutorial.type)
  const favorite = isFavorite(tutorial.id)

  // Le bouton favori ne doit pas declencher la navigation de la carte.
  const handleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(tutorial.id)
  }

  const TypeIcon = contentType?.icon

  return (
    <Link
      to={`/tutoriel/${tutorial.id}`}
      className="card group flex h-full flex-col p-5 hover:shadow-card-hover hover:ring-navy-300 dark:hover:ring-navy-600"
    >
      {/* Haut : type de contenu + favori */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          {TypeIcon && (
            <span className="icon-badge h-9 w-9">
              <TypeIcon className="h-[18px] w-[18px]" />
            </span>
          )}
          <div className="leading-tight">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-navy-400">
              {contentType?.label}
            </div>
            {tutorial.featured && (
              <div className="text-[11px] font-semibold text-brand-700 dark:text-brand-300">A la une</div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          aria-pressed={favorite}
          className="grid h-8 w-8 place-items-center rounded-lg text-navy-400 transition
                     hover:bg-navy-100 hover:text-brand-600 dark:hover:bg-navy-800"
        >
          <Heart
            className={`h-[18px] w-[18px] ${
              favorite ? 'fill-brand-600 text-brand-600 dark:fill-brand-400 dark:text-brand-400' : ''
            }`}
          />
        </button>
      </div>

      {/* Categorie (pastille neutre) */}
      {category && (
        <Badge color={category.color} className="mb-2.5 self-start">
          {category.label}
        </Badge>
      )}

      {/* Titre + description */}
      <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-navy-900 transition group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-300">
        {tutorial.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm text-navy-500 dark:text-navy-400">
        {tutorial.description}
      </p>

      {/* Pied : duree + niveau + fleche */}
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-navy-100 pt-3.5 dark:border-navy-800">
        <div className="flex flex-wrap items-center gap-3 text-xs text-navy-500 dark:text-navy-400">
          {tutorial.duration && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {tutorial.duration}
            </span>
          )}
          {level && (
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />
              {level.label}
            </span>
          )}
        </div>
        <ArrowUpRight className="h-4 w-4 text-navy-300 transition group-hover:text-brand-600 dark:text-navy-600 dark:group-hover:text-brand-400" />
      </div>
    </Link>
  )
}
