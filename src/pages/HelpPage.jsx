import { Link } from 'react-router-dom'
import {
  HelpCircle,
  Search,
  Filter,
  Heart,
  Moon,
  Link2,
  PlusCircle,
  ChevronDown,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

// Bloc "fonctionnalite" : une icone, un titre, une explication.
function Feature({ icon: Icon, title, children }) {
  return (
    <div className="card p-5">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-brand-500 text-white">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-3 font-bold text-navy-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-navy-500 dark:text-navy-300">{children}</p>
    </div>
  )
}

// Question/reponse repliable (utilise les balises natives details/summary).
function Faq({ question, children }) {
  return (
    <details className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy-900 dark:text-white">
        {question}
        <ChevronDown className="h-5 w-5 shrink-0 text-brand-500 transition group-open:rotate-180" />
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-200">{children}</div>
    </details>
  )
}

// ============================================================
//  Page "Aide"
// ============================================================
export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <SectionHeading
        icon={HelpCircle}
        title="Centre d'aide"
        subtitle="Tout ce qu'il faut savoir pour utiliser Normanclean Academy."
      />

      {/* Presentation rapide des fonctionnalites */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Feature icon={Search} title="Rechercher">
          Tapez un mot dans la barre de recherche : la liste se met a jour instantanement
          (titre, description et mots-cles).
        </Feature>
        <Feature icon={Filter} title="Filtrer">
          Affinez par categorie, par niveau ou par type de contenu (video, PDF, lien, texte).
        </Feature>
        <Feature icon={Heart} title="Favoris">
          Cliquez sur le coeur d'un tutoriel pour le garder de cote. Vos favoris restent
          memorises sur cet ordinateur.
        </Feature>
        <Feature icon={Link2} title="Partager">
          Sur la page d'un tutoriel, le bouton "Copier le lien" copie l'adresse a envoyer
          a un collegue.
        </Feature>
        <Feature icon={Moon} title="Mode sombre">
          Le bouton lune / soleil en haut a droite bascule entre l'affichage clair et sombre.
        </Feature>
        <Feature icon={PlusCircle} title="Ajouter un tutoriel">
          La page "Ajouter un tutoriel" vous aide a creer le code a coller dans le fichier
          de donnees.
        </Feature>
      </div>

      {/* Questions frequentes */}
      <h2 className="mb-4 mt-12 text-xl font-bold text-navy-900 dark:text-white">Questions frequentes</h2>
      <div className="space-y-3">
        <Faq question="Comment ajouter un nouveau tutoriel ?">
          Rendez-vous sur la page{' '}
          <Link to="/ajouter" className="font-semibold text-brand-600">Ajouter un tutoriel</Link>,
          remplissez le formulaire, copiez le code genere puis collez-le dans le fichier
          <code className="mx-1 rounded bg-navy-100 px-1 dark:bg-navy-800">src/data/tutorials.json</code>.
        </Faq>

        <Faq question="Faut-il connaitre le code informatique ?">
          Non. Pour ajouter un contenu, il suffit de copier-coller un bloc de texte dans un
          fichier. Aucune programmation n'est necessaire.
        </Faq>

        <Faq question="Mes favoris sont-ils visibles par les autres agences ?">
          Non. Les favoris sont enregistres uniquement dans le navigateur de votre ordinateur
          (localStorage). Ils ne sont pas partages.
        </Faq>

        <Faq question="Quels types de contenus puis-je ajouter ?">
          Quatre types : une video (YouTube ou Vimeo s'affichent directement), un document PDF,
          un lien externe, ou un texte / une procedure ecrite directement dans l'outil.
        </Faq>

        <Faq question="Comment mettre un tutoriel 'a la une' ?">
          Dans la fiche du tutoriel, mettez le champ
          <code className="mx-1 rounded bg-navy-100 px-1 dark:bg-navy-800">featured</code> a
          <code className="mx-1 rounded bg-navy-100 px-1 dark:bg-navy-800">true</code>. Il apparaitra
          alors dans la section "A la une" de l'accueil.
        </Faq>

        <Faq question="J'ai fait une erreur dans le fichier, le site est casse. Que faire ?">
          Verifiez les virgules entre les tutoriels et les guillemets autour des textes. Chaque
          tutoriel est separe par une virgule, et le dernier n'en a pas. En cas de doute, annulez
          votre derniere modification (Ctrl + Z) et reessayez.
        </Faq>
      </div>

      {/* Encart final */}
      <div className="mt-10 rounded-3xl bg-gradient-to-r from-violet-600 to-brand-500 p-8 text-center text-white">
        <h3 className="text-xl font-bold">Besoin d'aller plus loin ?</h3>
        <p className="mx-auto mt-2 max-w-lg text-white/80">
          Le fichier <code className="rounded bg-white/15 px-1">README.md</code> du projet contient
          le guide complet : installation, ajout de tutoriels et mise en ligne gratuite.
        </p>
        <Link to="/ajouter" className="btn mt-5 bg-white text-brand-600 hover:bg-white/90">
          <PlusCircle className="h-4 w-4" />
          Ajouter mon premier tutoriel
        </Link>
      </div>
    </div>
  )
}
