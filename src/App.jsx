import { Routes, Route, Link } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import TutorialDetailPage from './pages/TutorialDetailPage.jsx'
import AddTutorialPage from './pages/AddTutorialPage.jsx'
import HelpPage from './pages/HelpPage.jsx'

// Composant principal : la barre de navigation, la zone des pages, le pied de page.
// Chaque <Route> associe une adresse a une page.
export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tutoriel/:id" element={<TutorialDetailPage />} />
          <Route path="/ajouter" element={<AddTutorialPage />} />
          <Route path="/aide" element={<HelpPage />} />

          {/* Adresse inconnue : petit message + retour a l'accueil. */}
          <Route
            path="*"
            element={
              <div className="mx-auto max-w-2xl px-4 py-24 text-center">
                <h1 className="text-3xl font-extrabold text-navy-900 dark:text-white">Page introuvable</h1>
                <p className="mt-2 text-navy-500 dark:text-navy-300">
                  Cette page n'existe pas.
                </p>
                <Link to="/" className="btn-primary mt-6">Retour a l'accueil</Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
