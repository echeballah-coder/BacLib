import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

// Messages de chargement prédéfinis
export const LoadingMessages = {
  DEFAULT: 'Chargement en cours…',
  CONNEXION: 'Connexion en cours…',
  PAIEMENT: 'Paiement en cours…',
  TELECHARGEMENT: 'Téléchargement en cours…',
}

export default function LoadingState({
  className,
  message = LoadingMessages.DEFAULT,
  size = 'md',
  fullScreen = false,
}) {
  const sizes = {
    sm: { spinner: 'h-5 w-5', text: 'text-xs' },
    md: { spinner: 'h-8 w-8', text: 'text-sm' },
    lg: { spinner: 'h-12 w-12', text: 'text-base' },
  }

  const content = (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-12',
        fullScreen && 'fixed inset-0 bg-background/80 backdrop-blur-sm z-50',
        className
      )}
    >
      <Loader2 className={cn('animate-spin text-primary', sizes[size].spinner)} />
      {message && (
        <p className={cn('text-muted-foreground', sizes[size].text)}>
          {message}
        </p>
      )}
    </div>
  )

  return content
}

// Variantes prédéfinies
LoadingState.Connexion = function LoadingConnexion(props) {
  return <LoadingState message={LoadingMessages.CONNEXION} {...props} />
}

LoadingState.Paiement = function LoadingPaiement(props) {
  return <LoadingState message={LoadingMessages.PAIEMENT} {...props} />
}

LoadingState.Telechargement = function LoadingTelechargement(props) {
  return <LoadingState message={LoadingMessages.TELECHARGEMENT} {...props} />
}

// Spinner inline
export function Spinner({ className, size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }

  return (
    <Loader2 className={cn('animate-spin', sizes[size], className)} />
  )
}
