import { GraduationCap, Sparkles } from 'lucide-react'
import SearchBar from './SearchBar.jsx'

// Banniere d'accueil "premium" avec degrade, titre et barre de recherche.
export default function Hero({ search, onSearchChange }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-white shadow-card sm:px-10 sm:py-16">
      {/* Halos colores decoratifs en arriere-plan */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 ring-1 ring-white/20">
          <Sparkles className="h-4 w-4 text-brand-300" />
          Le centre de formation de votre agence
        </span>

        <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
          Bienvenue sur{' '}
          <span className="bg-gradient-to-r from-violet-300 to-brand-300 bg-clip-text text-transparent">
            Normanclean Academy
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base text-white/70 sm:text-lg">
          Retrouvez en quelques secondes tous les tutoriels, procedures et documents
          pour gerer votre agence au quotidien.
        </p>

        <div className="mx-auto mt-8 max-w-2xl text-left">
          <SearchBar value={search} onChange={onSearchChange} />
        </div>

        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/60">
          <GraduationCap className="h-4 w-4" />
          Recrutement, planning, facturation, relation client et bien plus.
        </p>
      </div>
    </section>
  )
}
