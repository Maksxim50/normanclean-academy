import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  CalendarDays,
  Heart,
  ExternalLink,
  Download,
  PlayCircle,
  Star,
} from 'lucide-react'

import tutorials from '../data/tutorials.json'
import { getCategory, getLevel, getContentType } from '../lib/constants.js'
import { formatDate, getVideoEmbedUrl } from '../lib/utils.js'
import { useFavorites } from '../context/FavoritesContext.jsx'

import Badge from '../components/Badge.jsx'
import CopyLinkButton from '../components/CopyLinkButton.jsx'
import TutorialCard from '../components/TutorialCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Affiche un texte simple : les lignes commencant par "- " deviennent une liste,
// les lignes vides separent les paragraphes.
function TextContent({ content }) {
  const blocks = content.split('\n').map((line) => line.trim())
  const elements = []
  let listItems = []

  const flushList = (key) => {
    if (listItems.length) {
      elements.push(
        <ul key={`ul-${key}`} className="my-3 space-y-2">
          {listItems.map((item, i) => (
            <li key={i} className="flex gap-2 text-navy-600 dark:text-navy-200">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>,
      )
      listItems = []
    }
  }

  blocks.forEach((line, index) => {
    if (line.startsWith('- ')) {
      listItems.push(line.slice(2))
    } else {
      flushList(index)
      if (line) {
        elements.push(
          <p key={index} className="my-3 leading-relaxed text-navy-600 dark:text-navy-200">
            {line}
          </p>,
        )
      }
    }
  })
  flushList('end')

  return <div>{elements}</div>
}

// ============================================================
//  Page de detail d'un tutoriel
// ============================================================
export default function TutorialDetailPage() {
  const { id } = useParams()
  const { isFavorite, toggleFavorite } = useFavorites()

  const tutorial = tutorials.find((t) => t.id === id)

  // Remonter en haut de page a chaque ouverture d'un tutoriel.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [id])

  // Tutoriel introuvable (mauvais lien) : message clair + retour.
  if (!tutorial) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Tutoriel introuvable</h1>
        <p className="mt-2 text-navy-500 dark:text-navy-300">
          Ce tutoriel n'existe pas ou a ete deplace.
        </p>
        <Link to="/" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Retour au catalogue
        </Link>
      </div>
    )
  }

  const category = getCategory(tutorial.category)
  const level = getLevel(tutorial.level)
  const contentType = getContentType(tutorial.type)
  const favorite = isFavorite(tutorial.id)
  const embedUrl = tutorial.type === 'video' ? getVideoEmbedUrl(tutorial.url) : null

  // Tutoriels de la meme categorie (hors celui affiche).
  const related = tutorials
    .filter((t) => t.category === tutorial.category && t.id !== tutorial.id)
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Retour */}
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-500 transition hover:text-brand-600 dark:text-navy-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au catalogue
      </Link>

      <article className="card overflow-hidden">
        {/* En-tete */}
        <div className="border-b border-navy-100 p-6 dark:border-navy-800 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {category && (
              <Badge color={category.color} icon={category.icon}>
                {category.label}
              </Badge>
            )}
            {contentType && (
              <Badge color={contentType.color} icon={contentType.icon}>
                {contentType.label}
              </Badge>
            )}
            {tutorial.featured && (
              <Badge color="text-brand-700 ring-1 ring-inset ring-brand-600/25 dark:text-brand-300 dark:ring-brand-500/30" icon={Star}>
                A la une
              </Badge>
            )}
          </div>

          <h1 className="text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
            {tutorial.title}
          </h1>
          <p className="mt-3 text-base text-navy-500 dark:text-navy-300">{tutorial.description}</p>

          {/* Meta-informations */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-navy-500 dark:text-navy-300">
            {tutorial.duration && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {tutorial.duration}
              </span>
            )}
            {level && (
              <span className="flex items-center gap-1.5">
                Niveau : <Badge color={level.color}>{level.label}</Badge>
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" /> Ajoute le {formatDate(tutorial.date)}
            </span>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleFavorite(tutorial.id)}
              aria-pressed={favorite}
              className={favorite ? 'btn bg-brand-600 text-white dark:bg-brand-500 dark:text-navy-950' : 'btn-ghost'}
            >
              <Heart className={`h-4 w-4 ${favorite ? 'fill-white' : ''}`} />
              {favorite ? 'Dans vos favoris' : 'Ajouter aux favoris'}
            </button>
            <CopyLinkButton value={typeof window !== 'undefined' ? window.location.href : ''} />
          </div>
        </div>

        {/* Contenu principal selon le type */}
        <div className="p-6 sm:p-8">
          {/* VIDEO */}
          {tutorial.type === 'video' &&
            (embedUrl ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <iframe
                  src={embedUrl}
                  title={tutorial.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <ResourceButton url={tutorial.url} icon={PlayCircle} label="Regarder la video" />
            ))}

          {/* PDF */}
          {tutorial.type === 'pdf' && (
            <div className="space-y-4">
              <div className="hidden h-[70vh] w-full overflow-hidden rounded-2xl border border-navy-100 sm:block dark:border-navy-800">
                <iframe src={tutorial.url} title={tutorial.title} className="h-full w-full" />
              </div>
              <ResourceButton url={tutorial.url} icon={Download} label="Ouvrir / Telecharger le PDF" />
            </div>
          )}

          {/* LIEN EXTERNE */}
          {tutorial.type === 'lien' && (
            <ResourceButton url={tutorial.url} icon={ExternalLink} label="Ouvrir le lien" />
          )}

          {/* TEXTE */}
          {tutorial.type === 'texte' && tutorial.content && (
            <div>
              <TextContent content={tutorial.content} />
              {tutorial.url && (
                <div className="mt-4">
                  <ResourceButton url={tutorial.url} icon={ExternalLink} label="Ressource associee" />
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {tutorial.tags?.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-navy-100 pt-6 dark:border-navy-800">
              <span className="text-sm font-semibold text-navy-500 dark:text-navy-300">Mots-cles :</span>
              {tutorial.tags.map((tag) => (
                <Badge key={tag} color="bg-navy-100 text-navy-600 dark:bg-navy-800 dark:text-navy-200">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Tutoriels lies */}
      {related.length > 0 && (
        <section className="mt-12">
          <SectionHeading title="Dans la meme categorie" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <TutorialCard key={t.id} tutorial={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

// Bouton qui ouvre une ressource externe dans un nouvel onglet.
function ResourceButton({ url, icon: Icon, label }) {
  if (!url) {
    return (
      <p className="rounded-2xl bg-navy-50 px-4 py-3 text-sm text-navy-500 dark:bg-navy-800 dark:text-navy-300">
        Aucun lien de ressource n'a ete renseigne pour ce tutoriel.
      </p>
    )
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary">
      <Icon className="h-4 w-4" />
      {label}
    </a>
  )
}
