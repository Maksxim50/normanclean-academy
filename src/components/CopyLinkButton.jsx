import { useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { copyToClipboard } from '../lib/utils.js'

// Bouton "Copier le lien" : copie l'adresse fournie et affiche une confirmation.
export default function CopyLinkButton({ value, label = 'Copier le lien', className = '' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ok = await copyToClipboard(value)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button type="button" onClick={handleCopy} className={`btn-ghost ${className}`}>
      {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Link2 className="h-4 w-4" />}
      {copied ? 'Lien copie !' : label}
    </button>
  )
}
