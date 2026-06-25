// Petite pastille coloree (categorie, niveau, type de contenu...).
// `color` recoit des classes Tailwind (ex : "bg-blue-100 text-blue-700").
export default function Badge({ icon: Icon, color = 'bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-200', children, className = '' }) {
  return (
    <span className={`chip ${color} ${className}`}>
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </span>
  )
}
