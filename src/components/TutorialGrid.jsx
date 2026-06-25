import TutorialCard from './TutorialCard.jsx'
import EmptyState from './EmptyState.jsx'

// Grille responsive de cartes de tutoriels.
// 1 colonne sur mobile, 2 sur tablette, 3 sur grand ecran.
export default function TutorialGrid({ tutorials, emptyMessage }) {
  if (!tutorials || tutorials.length === 0) {
    return <EmptyState message={emptyMessage} />
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tutorials.map((tutorial, index) => (
        <div
          key={tutorial.id}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
        >
          <TutorialCard tutorial={tutorial} />
        </div>
      ))}
    </div>
  )
}
