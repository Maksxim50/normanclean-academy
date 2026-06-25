// Titre de section avec une petite icone et un sous-titre facultatif.
export default function SectionHeading({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900 dark:text-white sm:text-2xl">
          {Icon && (
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-brand-500 text-white">
              <Icon className="h-5 w-5" />
            </span>
          )}
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-300">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  )
}
