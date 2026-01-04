import { cn } from '@/lib/utils'
import { AlertCircle, AlertTriangle, Info, CheckCircle, X } from 'lucide-react'

const alertVariants = {
  info: {
    container: 'bg-blue-50 border-blue-200 text-blue-800',
    icon: Info,
  },
  warning: {
    container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    icon: AlertTriangle,
  },
  error: {
    container: 'bg-red-50 border-red-200 text-error',
    icon: AlertCircle,
  },
  success: {
    container: 'bg-green-50 border-green-200 text-green-800',
    icon: CheckCircle,
  },
}

export default function Alert({
  className,
  variant = 'info',
  title,
  children,
  onClose,
  ...props
}) {
  const { container, icon: Icon } = alertVariants[variant]

  return (
    <div
      role="alert"
      className={cn(
        'relative flex gap-3 rounded-lg border p-4',
        container,
        className
      )}
      {...props}
    >
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <div className="flex-1">
        {title && (
          <h4 className="font-medium mb-1">{title}</h4>
        )}
        <div className="text-sm">{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 hover:bg-black/10 rounded transition-colors"
          aria-label="Fermer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

// Alias pour Banner (même composant)
export const Banner = Alert

// Messages d'erreur prédéfinis
export const AlertMessages = {
  PAIEMENT_FONDS: '⚠ Paiement refusé : fonds insuffisants. Aucun débit n\'a été effectué.',
  PAIEMENT_CARTE_EXPIREE: '⚠ Paiement refusé : carte expirée. Vérifiez vos informations ou essayez un autre moyen.',
  COURS_COMPLET: '⚠ Ce cours est complet – Plus aucune place disponible.',
  ECHEC_CONNEXION: '⚠ Échec de connexion – Veuillez réessayer plus tard.',
}
