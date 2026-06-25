import SearchBar from './SearchBar.jsx'

// Acces rapide : pre-remplit la recherche d'un clic.
const QUICK = ['Recrutement', 'Planning', 'Facturation', 'Relation client']

// Banniere d'accueil "Clair & epure" : claire, alignee a gauche, sans bloc
// sombre ni degrade. La barre de recherche est la piece maitresse.
export default function Hero({ search, onSearchChange }) {
  return (
    <section className="border-b border-navy-200 pb-10 pt-2 dark:border-navy-800">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-200 px-3 py-1 text-xs font-medium uppercase tracking-wider text-navy-500 dark:border-navy-700 dark:text-navy-400">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600 dark:bg-brand-500" />
          Centre de formation
        </span>

        <h1 className="mt-5 text-4xl font-semibold leading-[1.07] text-navy-900 dark:text-white sm:text-5xl">
          Toute la formation de votre agence, au bon endroit.
        </h1>

        <p className="mt-4 max-w-xl text-base text-navy-500 dark:text-navy-300 sm:text-lg">
          Retrouvez en quelques secondes le bon tutoriel, la bonne procedure, le bon document.
        </p>

        <div className="mt-7 max-w-2xl">
          <SearchBar value={search} onChange={onSearchChange} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-navy-400">Acces rapide :</span>
          {QUICK.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onSearchChange(q)}
              className="rounded-full border border-navy-200 px-3 py-1 text-xs font-medium text-navy-600 transition hover:border-brand-500 hover:text-brand-700 dark:border-navy-700 dark:text-navy-300 dark:hover:border-brand-500 dark:hover:text-brand-300"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
