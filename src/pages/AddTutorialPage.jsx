import { useMemo, useState } from 'react'
import { PlusCircle, FileJson, Wand2, Info } from 'lucide-react'

import { CATEGORIES, LEVELS, CONTENT_TYPES } from '../lib/constants.js'
import { normalize } from '../lib/utils.js'
import CopyLinkButton from '../components/CopyLinkButton.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Fabrique un identifiant simple a partir du titre (ex : "Gerer le planning" -> "gerer-le-planning").
function slugify(text) {
  return normalize(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40)
}

// ============================================================
//  Page "Ajouter un tutoriel"
//  ------------------------------------------------------------
//  Cette page NE MODIFIE PAS le site automatiquement. Elle vous aide
//  a fabriquer le "bloc" de code a copier dans le fichier de donnees.
//  C'est volontaire : aucun risque de casser quoi que ce soit.
// ============================================================
export default function AddTutorialPage() {
  const today = new Date().toISOString().slice(0, 10)

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: CATEGORIES[0].id,
    tags: '',
    type: 'video',
    duration: '',
    level: 'debutant',
    url: '',
    content: '',
    date: today,
    featured: false,
  })

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: value }))
  }

  // Construit l'objet JSON final, pret a coller.
  const jsonOutput = useMemo(() => {
    const obj = {
      id: slugify(form.title) || 'mon-tutoriel',
      title: form.title || 'Titre du tutoriel',
      description: form.description,
      category: form.category,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      type: form.type,
      duration: form.duration,
      level: form.level,
      url: form.url,
      content: form.type === 'texte' ? form.content : '',
      date: form.date,
      featured: form.featured,
      views: 0,
    }
    return JSON.stringify(obj, null, 2)
  }, [form])

  const inputBase = 'input'
  const labelBase = 'mb-1.5 block text-sm font-semibold text-navy-700 dark:text-navy-200'

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <SectionHeading
        icon={PlusCircle}
        title="Ajouter un tutoriel"
        subtitle="Remplissez le formulaire, copiez le code genere, collez-le dans le fichier de donnees."
      />

      {/* Mode d'emploi en 3 etapes */}
      <ol className="mb-8 grid gap-4 sm:grid-cols-3">
        {[
          { n: 1, t: 'Remplir le formulaire', d: 'Renseignez les informations du nouveau tutoriel ci-dessous.' },
          { n: 2, t: 'Copier le code', d: 'Cliquez sur "Copier le code JSON" a droite (ou en bas sur mobile).' },
          {
            n: 3,
            t: 'Coller dans le fichier',
            d: 'Ouvrez src/data/tutorials.json et collez le bloc juste apres le premier crochet [ (sans oublier la virgule).',
          },
        ].map((step) => (
          <li key={step.n} className="card p-5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white dark:bg-brand-500 dark:text-navy-950">
              {step.n}
            </span>
            <h3 className="mt-3 font-bold text-navy-900 dark:text-white">{step.t}</h3>
            <p className="mt-1 text-sm text-navy-500 dark:text-navy-300">{step.d}</p>
          </li>
        ))}
      </ol>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* --- Formulaire --- */}
        <form className="card space-y-4 p-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className={labelBase}>Titre</label>
            <input className={inputBase} value={form.title} onChange={update('title')} placeholder="Ex : Gerer les conges dans le planning" />
          </div>

          <div>
            <label className={labelBase}>Description courte</label>
            <input className={inputBase} value={form.description} onChange={update('description')} placeholder="Une phrase qui resume le tutoriel" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelBase}>Categorie</label>
              <select className={inputBase} value={form.category} onChange={update('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelBase}>Type de contenu</label>
              <select className={inputBase} value={form.type} onChange={update('type')}>
                {CONTENT_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelBase}>Niveau</label>
              <select className={inputBase} value={form.level} onChange={update('level')}>
                {LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelBase}>Duree estimee</label>
              <input className={inputBase} value={form.duration} onChange={update('duration')} placeholder="Ex : 8 min" />
            </div>
          </div>

          <div>
            <label className={labelBase}>Tags / mots-cles (separes par des virgules)</label>
            <input className={inputBase} value={form.tags} onChange={update('tags')} placeholder="planning, conges, absences" />
          </div>

          <div>
            <label className={labelBase}>
              Lien vers la ressource {form.type === 'texte' && '(facultatif pour un texte)'}
            </label>
            <input className={inputBase} value={form.url} onChange={update('url')} placeholder="https://..." />
          </div>

          {/* Le contenu texte n'apparait que pour le type "Texte" */}
          {form.type === 'texte' && (
            <div>
              <label className={labelBase}>Contenu du texte</label>
              <textarea
                className={`${inputBase} min-h-[140px]`}
                value={form.content}
                onChange={update('content')}
                placeholder={'Ecrivez votre procedure ici.\nUne ligne commencant par "- " devient une puce.'}
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelBase}>Date d'ajout</label>
              <input type="date" className={inputBase} value={form.date} onChange={update('date')} />
            </div>
            <label className="flex cursor-pointer items-center gap-3 self-end rounded-2xl border border-navy-200 px-4 py-3 dark:border-navy-700">
              <input type="checkbox" checked={form.featured} onChange={update('featured')} className="h-5 w-5 accent-brand-500" />
              <span className="text-sm font-semibold text-navy-700 dark:text-navy-200">Mettre a la une</span>
            </label>
          </div>
        </form>

        {/* --- Apercu du code genere --- */}
        <div className="card flex flex-col p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-bold text-navy-900 dark:text-white">
              <FileJson className="h-5 w-5 text-brand-500" />
              Code a copier
            </h3>
            <CopyLinkButton value={jsonOutput} label="Copier le code JSON" />
          </div>

          <pre className="flex-1 overflow-auto rounded-2xl bg-navy-950 p-4 text-xs leading-relaxed text-emerald-200">
            <code>{jsonOutput}</code>
          </pre>

          <div className="mt-4 flex gap-3 rounded-2xl bg-brand-50 p-4 text-sm text-navy-700 dark:bg-navy-800 dark:text-navy-200">
            <Wand2 className="h-5 w-5 shrink-0 text-brand-600 dark:text-brand-300" />
            <p>
              L'identifiant <code className="rounded bg-white/70 px-1 dark:bg-navy-900">id</code> est genere
              automatiquement a partir du titre. Verifiez simplement qu'il n'existe pas deja dans le fichier.
            </p>
          </div>
        </div>
      </div>

      {/* Documentation des champs */}
      <section className="card mt-8 p-6">
        <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900 dark:text-white">
          <Info className="h-5 w-5 text-brand-500" />
          A quoi sert chaque champ ?
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-navy-200 text-navy-500 dark:border-navy-700 dark:text-navy-300">
                <th className="py-2 pr-4 font-semibold">Champ</th>
                <th className="py-2 pr-4 font-semibold">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100 dark:divide-navy-800">
              {[
                ['id', 'Identifiant unique du tutoriel. Ne doit jamais etre identique a un autre.'],
                ['title', 'Le titre affiche sur la carte et la page de detail.'],
                ['description', 'Phrase courte affichee sous le titre.'],
                ['category', 'Une des 10 categories existantes (texte exact).'],
                ['tags', 'Liste de mots-cles pour la recherche, entre crochets.'],
                ['type', 'video, pdf, lien ou texte.'],
                ['duration', 'Duree estimee, ex : "8 min".'],
                ['level', 'debutant, intermediaire ou avance.'],
                ['url', 'Adresse de la video / du PDF / du lien externe.'],
                ['content', 'Le texte complet (uniquement pour le type "texte").'],
                ['date', 'Date d\'ajout au format AAAA-MM-JJ, ex : "2026-06-25".'],
                ['featured', 'true pour mettre "a la une", sinon false.'],
                ['views', 'Nombre de consultations (sert au classement "populaires"). Mettez 0.'],
              ].map(([field, role]) => (
                <tr key={field}>
                  <td className="py-2 pr-4 font-mono text-brand-600">{field}</td>
                  <td className="py-2 pr-4 text-navy-600 dark:text-navy-200">{role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
