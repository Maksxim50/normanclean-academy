// ============================================================
//  Constantes de l'application
//  ------------------------------------------------------------
//  C'est ici que sont definies les CATEGORIES, les NIVEAUX et les
//  TYPES DE CONTENU. Pour ajouter une categorie, ajoutez simplement
//  une ligne dans le tableau CATEGORIES ci-dessous.
// ============================================================

import {
  Building2,
  UserPlus,
  Users,
  CalendarDays,
  ReceiptText,
  Briefcase,
  HeartHandshake,
  Sparkles,
  MonitorSmartphone,
  ClipboardList,
  Video,
  FileText,
  Link as LinkIcon,
  AlignLeft,
} from 'lucide-react'

// --- Categories ---
// `id`    : valeur exacte ecrite dans le fichier tutorials.json (champ "category")
// `label` : texte affiche a l'ecran
// `icon`  : icone associee
// `color` : classes Tailwind pour la pastille de couleur
export const CATEGORIES = [
  { id: "Gestion d'agence", label: "Gestion d'agence", icon: Building2, color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300' },
  { id: 'Recrutement', label: 'Recrutement', icon: UserPlus, color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' },
  { id: 'RH', label: 'RH', icon: Users, color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300' },
  { id: 'Planning', label: 'Planning', icon: CalendarDays, color: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300' },
  { id: 'Facturation', label: 'Facturation', icon: ReceiptText, color: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' },
  { id: 'Commercial', label: 'Commercial', icon: Briefcase, color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300' },
  { id: 'Relation client', label: 'Relation client', icon: HeartHandshake, color: 'bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300' },
  { id: 'Intervenantes', label: 'Intervenantes', icon: Sparkles, color: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/15 dark:text-fuchsia-300' },
  { id: 'Logiciel metier', label: 'Logiciel metier', icon: MonitorSmartphone, color: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300' },
  { id: 'Procedures internes', label: 'Procedures internes', icon: ClipboardList, color: 'bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300' },
]

// --- Niveaux ---
export const LEVELS = [
  { id: 'debutant', label: 'Debutant', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' },
  { id: 'intermediaire', label: 'Intermediaire', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300' },
  { id: 'avance', label: 'Avance', color: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' },
]

// --- Types de contenu ---
export const CONTENT_TYPES = [
  { id: 'video', label: 'Video', icon: Video, color: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300' },
  { id: 'pdf', label: 'PDF', icon: FileText, color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300' },
  { id: 'lien', label: 'Lien externe', icon: LinkIcon, color: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300' },
  { id: 'texte', label: 'Texte', icon: AlignLeft, color: 'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300' },
]

// --- Petits utilitaires pour retrouver une definition a partir de son id ---
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id)
export const getLevel = (id) => LEVELS.find((l) => l.id === id)
export const getContentType = (id) => CONTENT_TYPES.find((t) => t.id === id)
