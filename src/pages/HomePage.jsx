import { useMemo, useState } from 'react'
import { Sparkles, Clock3, Flame, BookOpen, Heart } from 'lucide-react'

import tutorials from '../data/tutorials.json'
import { filterTutorials, sortByDateDesc, sortByPopularity } from '../lib/utils.js'
import { useFavorites } from '../context/FavoritesContext.jsx'

import Hero from '../components/Hero.jsx'
import StatsBar from '../components/StatsBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import Filters from '../components/Filters.jsx'
import TutorialGrid from '../components/TutorialGrid.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// ============================================================
//  Page d'accueil / catalogue
//  C'est la page principale : recherche, filtres et listes de tutoriels.
// ============================================================
export default function HomePage() {
  const { favorites } = useFavorites()

  // --- Criteres de recherche et de filtre ---
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [level, setLevel] = useState('')
  const [type, setType] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  // Un filtre est-il actif ? (sert a savoir quoi afficher)
  const hasActiveFilter = Boolean(search || category || level || type || onlyFavorites)

  const reset = () => {
    setSearch('')
    setCategory('')
    setLevel('')
    setType('')
    setOnlyFavorites(false)
  }

  // --- Liste filtree (recalculee uniquement quand un critere change) ---
  const filtered = useMemo(() => {
    let list = filterTutorials(tutorials, { query: search, category, level, type })
    if (onlyFavorites) list = list.filter((t) => favorites.includes(t.id))
    return list
  }, [search, category, level, type, onlyFavorites, favorites])

  // Nombre de tutoriels par categorie (pour les pastilles), en tenant compte
  // des autres filtres actifs mais pas de la categorie elle-meme.
  const categoryCounts = useMemo(() => {
    let base = filterTutorials(tutorials, { query: search, level, type })
    if (onlyFavorites) base = base.filter((t) => favorites.includes(t.id))
    const counts = {}
    for (const t of base) counts[t.category] = (counts[t.category] || 0) + 1
    return counts
  }, [search, level, type, onlyFavorites, favorites])

  // Listes mises en avant (affichees uniquement sans filtre actif).
  const featured = useMemo(() => tutorials.filter((t) => t.featured), [])
  const recent = useMemo(() => sortByDateDesc(tutorials).slice(0, 6), [])
  const popular = useMemo(() => sortByPopularity(tutorials).slice(0, 6), [])

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
      {/* Banniere + recherche */}
      <Hero search={search} onSearchChange={setSearch} />

      {/* Statistiques */}
      <StatsBar tutorials={tutorials} />

      {/* Panneau de filtres */}
      <section className="card space-y-5 p-5 sm:p-6">
        <CategoryFilter active={category} onChange={setCategory} counts={categoryCounts} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy-100 pt-4 dark:border-navy-800">
          <Filters
            level={level}
            type={type}
            onLevelChange={setLevel}
            onTypeChange={setType}
            onReset={reset}
            showReset={hasActiveFilter}
          />
          {/* Bouton "Mes favoris" */}
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`chip border transition ${
              onlyFavorites
                ? 'border-transparent bg-brand-500 text-white'
                : 'border-navy-200 bg-white text-navy-700 hover:border-brand-300 dark:border-navy-700 dark:bg-navy-900 dark:text-navy-100'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-white' : ''}`} />
            Mes favoris ({favorites.length})
          </button>
        </div>
      </section>

      {/* Resultats OU sections mises en avant */}
      {hasActiveFilter ? (
        <section>
          <SectionHeading
            icon={BookOpen}
            title={`${filtered.length} resultat${filtered.length > 1 ? 's' : ''}`}
            subtitle="Affinez encore avec la recherche ou les filtres ci-dessus."
          />
          <TutorialGrid
            tutorials={filtered}
            emptyMessage={
              onlyFavorites
                ? "Vous n'avez pas encore de favori. Cliquez sur le coeur d'un tutoriel pour l'ajouter."
                : 'Aucun tutoriel ne correspond a votre recherche.'
            }
          />
        </section>
      ) : (
        <>
          {featured.length > 0 && (
            <section>
              <SectionHeading
                icon={Sparkles}
                title="A la une"
                subtitle="Les tutoriels essentiels selectionnes pour vous."
              />
              <TutorialGrid tutorials={featured} />
            </section>
          )}

          <section>
            <SectionHeading
              icon={Clock3}
              title="Derniers ajouts"
              subtitle="Les nouveautes recemment ajoutees au catalogue."
            />
            <TutorialGrid tutorials={recent} />
          </section>

          <section>
            <SectionHeading
              icon={Flame}
              title="Les plus consultes"
              subtitle="Les tutoriels favoris des agences."
            />
            <TutorialGrid tutorials={popular} />
          </section>

          <section>
            <SectionHeading
              icon={BookOpen}
              title="Tout le catalogue"
              subtitle={`${tutorials.length} tutoriels disponibles.`}
            />
            <TutorialGrid tutorials={sortByDateDesc(tutorials)} />
          </section>
        </>
      )}
    </div>
  )
}
