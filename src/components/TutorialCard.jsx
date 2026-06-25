import { Link } from 'react-router-dom'
import { Clock, Heart, Star, ArrowUpRight } from 'lucide-react'
import { getCategory, getLevel, getContentType } from '../lib/constants.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import Badge from './Badge.jsx'

// Carte d'un tutoriel (style "mini Netflix").
// Toute la carte est cliquable et mene a la page de detail.
export default function TutorialCard({ tutorial }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const category = getCategory(tutorial.category)
  const level = getLevel(tutorial.level)
  const contentType = getContentType(tutorial.type)
  const favorite = isFavorite(tutorial.id)

  // Le bouton favori ne doit PAS declencher la navigation de la carte.
  const handleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(tutorial.id)
  }

  const TypeIcon = contentType?.icon

  return (
    <Link
      to={`/tutoriel/${tutorial.id}`}
      className="card group relative flex h-full flex-col p-5 hover:-translate-y-1 hover:shadow-card-hover"
    >
      {/* Bandeau haut : type de contenu + favori */}
      <div className="mb-4 flex items-start justify-between">
        <span className="flex items-center gap-2">
          {TypeIcon && (
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${contentType.color}`}>
              <TypeIcon className="h-5 w-5" />
            </span>
          )}
          {tutorial.featured && (
            <Badge color="bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" icon={Star}>
              A la une
            </Badge>
          )}
        </span>

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          aria-pressed={favorite}
          className="grid h-9 w-9 place-items-center rounded-full text-navy-400 transition
                     hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-navy-800"
        >
          <Heart className={`h-5 w-5 ${favorite ? 'fill-brand-500 text-brand-500' : ''}`} />
        </button>
      </div>

      {/* Categorie */}
      {category && (
        <Badge color={category.color} icon={category.icon} className="mb-2 self-start">
          {category.label}
        </Badge>
      )}

      {/* Titre + description */}
      <h3 className="line-clamp-2 text-base font-bold text-navy-900 transition group-hover:text-brand-600 dark:text-white">
        {tutorial.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm text-navy-500 dark:text-navy-300">
        {tutorial.description}
      </p>

      {/* Pied de carte : duree, niveau, fleche */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {tutorial.duration && (
            <span className="flex items-center gap-1 text-xs font-medium text-navy-400">
              <Clock className="h-3.5 w-3.5" />
              {tutorial.duration}
            </span>
          )}
          {level && <Badge color={level.color}>{level.label}</Badge>}
        </div>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-50 text-navy-400
                         transition group-hover:bg-brand-500 group-hover:text-white dark:bg-navy-800">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}
