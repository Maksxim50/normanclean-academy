// ============================================================
//  Fonctions utilitaires (aides reutilisables)
// ============================================================

// Met une chaine en minuscules et retire les accents.
// Sert a faire une recherche "souple" (ex : "facturé" trouve "facture").
export function normalize(text = '') {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // retire les accents
}

// Transforme une date "2026-05-12" en "12 mai 2026".
export function formatDate(isoDate) {
  if (!isoDate) return ''
  try {
    return new Date(isoDate).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return isoDate
  }
}

// Recherche dans le titre, la description et les tags d'un tutoriel.
export function matchesSearch(tutorial, query) {
  if (!query) return true
  const q = normalize(query)
  const haystack = normalize(
    [tutorial.title, tutorial.description, (tutorial.tags || []).join(' ')].join(' '),
  )
  return haystack.includes(q)
}

// Filtre une liste de tutoriels selon les criteres choisis par l'utilisateur.
export function filterTutorials(tutorials, { query, category, level, type } = {}) {
  return tutorials.filter((t) => {
    if (!matchesSearch(t, query)) return false
    if (category && t.category !== category) return false
    if (level && t.level !== level) return false
    if (type && t.type !== type) return false
    return true
  })
}

// Trie du plus recent au plus ancien (par date d'ajout).
export function sortByDateDesc(tutorials) {
  return [...tutorials].sort((a, b) => new Date(b.date) - new Date(a.date))
}

// Trie du plus consulte au moins consulte (champ "views", optionnel).
export function sortByPopularity(tutorials) {
  return [...tutorials].sort((a, b) => (b.views || 0) - (a.views || 0))
}

// A partir d'une URL YouTube ou Vimeo, renvoie l'adresse "embed" a mettre
// dans un lecteur integre. Renvoie null si ce n'est pas reconnu.
export function getVideoEmbedUrl(url = '') {
  if (!url) return null

  // YouTube : youtu.be/ID  ou  youtube.com/watch?v=ID
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  )
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`

  // Vimeo : vimeo.com/123456789
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`

  return null
}

// Copie un texte dans le presse-papiers. Renvoie true si ca a fonctionne.
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
    // Methode de secours pour les anciens navigateurs.
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
    return true
  } catch {
    return false
  }
}
