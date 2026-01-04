import { cn } from '@/lib/utils'
import { FileX, Package, BookOpen, Heart, User, Search } from 'lucide-react'
import Button from './Button'

// Messages vides prédéfinis
export const EmptyMessages = {
  FAVORIS: 'Vous n\'avez pas encore ajouté de favoris.',
  MES_PACKS: 'Vous n\'avez pas encore acheté de pack Premium.',
  MES_COURS: 'Vous n\'êtes inscrit à aucun cours pour le moment.',
  CATALOGUE_COURS: 'Aucun cours trouvé.',
  PROFIL: 'Vous n\'avez pas encore configuré votre profil.',
}

const emptyIcons = {
  default: FileX,
  favoris: Heart,
  packs: Package,
  cours: BookOpen,
  profil: User,
  recherche: Search,
}

export default function EmptyState({
  className,
  icon = 'default',
  title,
  message,
  action,
  actionLabel,
  onAction,
}) {
  const Icon = typeof icon === 'string' ? emptyIcons[icon] || emptyIcons.default : icon

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-12 px-4',
        className
      )}
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      
      {title && (
        <h3 className="text-lg font-medium text-foreground mb-2">
          {title}
        </h3>
      )}
      
      <p className="text-muted-foreground max-w-sm">
        {message}
      </p>

      {(action || onAction) && actionLabel && (
        <Button
          variant="primary"
          className="mt-6"
          onClick={onAction}
          {...(action && { as: 'a', href: action })}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

// Composants prédéfinis
EmptyState.Favoris = function EmptyFavoris(props) {
  return (
    <EmptyState
      icon="favoris"
      message={EmptyMessages.FAVORIS}
      {...props}
    />
  )
}

EmptyState.Packs = function EmptyPacks(props) {
  return (
    <EmptyState
      icon="packs"
      message={EmptyMessages.MES_PACKS}
      actionLabel="DÉCOUVRIR"
      action="/packs"
      {...props}
    />
  )
}

EmptyState.Cours = function EmptyCours(props) {
  return (
    <EmptyState
      icon="cours"
      message={EmptyMessages.MES_COURS}
      actionLabel="DÉCOUVRIR"
      action="/courses"
      {...props}
    />
  )
}

EmptyState.CatalogueCours = function EmptyCatalogueCours(props) {
  return (
    <EmptyState
      icon="recherche"
      message={EmptyMessages.CATALOGUE_COURS}
      {...props}
    />
  )
}

EmptyState.Profil = function EmptyProfil(props) {
  return (
    <EmptyState
      icon="profil"
      message={EmptyMessages.PROFIL}
      actionLabel="ENREGISTRER"
      {...props}
    />
  )
}
