// ============================================================
//  Constantes de l'application
//  ------------------------------------------------------------
//  CATEGORIES, NIVEAUX et TYPES DE CONTENU.
//  Direction "Clair & epure" : pas de couleurs par categorie (on evite
//  l'arc-en-ciel). Les categories sont des pastilles NEUTRES a bordure fine ;
//  l'accent vert est reserve aux types de contenu et aux elements actifs.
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

// Pastille neutre (bordure fine) — utilisee pour les categories et niveaux.
const NEUTRAL =
  'text-navy-600 ring-1 ring-inset ring-navy-200 dark:text-navy-300 dark:ring-navy-700'

// Pastille accent (bordure fine vert sapin) — utilisee pour les types de contenu.
const ACCENT =
  'text-brand-700 ring-1 ring-inset ring-brand-600/25 dark:text-brand-300 dark:ring-brand-500/30'

// --- Categories ---
// `id`/`label`/`icon` ; la couleur est volontairement neutre et identique
// pour toutes (cohorence visuelle facon "taxonomie calme").
export const CATEGORIES = [
  { id: "Gestion d'agence", label: "Gestion d'agence", icon: Building2, color: NEUTRAL },
  { id: 'Recrutement', label: 'Recrutement', icon: UserPlus, color: NEUTRAL },
  { id: 'RH', label: 'RH', icon: Users, color: NEUTRAL },
  { id: 'Planning', label: 'Planning', icon: CalendarDays, color: NEUTRAL },
  { id: 'Facturation', label: 'Facturation', icon: ReceiptText, color: NEUTRAL },
  { id: 'Commercial', label: 'Commercial', icon: Briefcase, color: NEUTRAL },
  { id: 'Relation client', label: 'Relation client', icon: HeartHandshake, color: NEUTRAL },
  { id: 'Intervenantes', label: 'Intervenantes', icon: Sparkles, color: NEUTRAL },
  { id: 'Logiciel metier', label: 'Logiciel metier', icon: MonitorSmartphone, color: NEUTRAL },
  { id: 'Procedures internes', label: 'Procedures internes', icon: ClipboardList, color: NEUTRAL },
]

// --- Niveaux ---
export const LEVELS = [
  { id: 'debutant', label: 'Debutant', color: NEUTRAL },
  { id: 'intermediaire', label: 'Intermediaire', color: NEUTRAL },
  { id: 'avance', label: 'Avance', color: NEUTRAL },
]

// --- Types de contenu ---
export const CONTENT_TYPES = [
  { id: 'video', label: 'Video', icon: Video, color: ACCENT },
  { id: 'pdf', label: 'PDF', icon: FileText, color: ACCENT },
  { id: 'lien', label: 'Lien externe', icon: LinkIcon, color: ACCENT },
  { id: 'texte', label: 'Texte', icon: AlignLeft, color: ACCENT },
]

// --- Utilitaires de recherche par id ---
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id)
export const getLevel = (id) => LEVELS.find((l) => l.id === id)
export const getContentType = (id) => CONTENT_TYPES.find((t) => t.id === id)
