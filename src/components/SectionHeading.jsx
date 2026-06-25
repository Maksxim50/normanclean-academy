// Titre de section : un petit repere accent vertical + titre + sous-titre.
// (Le prop `icon` est accepte pour compatibilite mais n'est plus affiche
// dans cette direction epuree.)
export default function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="mt-1 h-6 w-1 shrink-0 rounded-full bg-brand-600 dark:bg-brand-500" />
        <div>
          <h2 className="text-xl font-semibold text-navy-900 dark:text-white sm:text-2xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}
