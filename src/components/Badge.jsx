// Petite pastille coloree (categorie, niveau, type de contenu...).
// `color` recoit des classes Tailwind (ex : "bg-blue-100 text-blue-700").
export default function Badge({ icon: Icon, color = 'text-navy-600 ring-1 ring-inset ring-navy-200 dark:text-navy-300 dark:ring-navy-700', children, className = '' }) {
  return (
    <span className={`chip ${color} ${className}`}>
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </span>
  )
}
