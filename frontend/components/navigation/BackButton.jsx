'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

export default function BackButton({ fallbackHref = '/' }) {
  const router = useRouter()

  const handleBack = () => {
    // Vérifier si on a un historique de navigation
    if (window.history.length > 1) {
      router.back()
    } else {
      // Fallback vers la page d'accueil si pas d'historique
      router.push(fallbackHref)
    }
  }

  return (
    <button
      onClick={handleBack}
      className="flex items-center gap-1 p-2 -ml-2 text-foreground hover:bg-muted rounded-md transition-colors"
      aria-label="RETOUR"
    >
      <ArrowLeft className="h-5 w-5" />
      <span className="text-sm font-medium hidden sm:inline">RETOUR</span>
    </button>
  )
}
