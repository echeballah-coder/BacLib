import { cn } from '@/lib/utils'

const badgeVariants = {
  default: 'bg-secondary text-secondary-foreground',
  primary: 'bg-primary/10 text-primary',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  error: 'bg-red-100 text-error',
  info: 'bg-blue-100 text-blue-700',
  premium: 'bg-gradient-to-r from-primary to-violet-600 text-white',
  complet: 'bg-red-100 text-error',
  gratuit: 'bg-emerald-100 text-emerald-700',
}

const badgeSizes = {
  sm: 'text-[10px] px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
  lg: 'text-sm px-3 py-1',
}

export default function Badge({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        badgeVariants[variant],
        badgeSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

// Badges prédéfinis
Badge.Gratuit = function BadgeGratuit(props) {
  return <Badge variant="gratuit" {...props}>Gratuit</Badge>
}

Badge.Premium = function BadgePremium(props) {
  return <Badge variant="premium" {...props}>Premium</Badge>
}

Badge.Complet = function BadgeComplet(props) {
  return <Badge variant="complet" {...props}>COMPLET</Badge>
}

Badge.Nouveau = function BadgeNouveau(props) {
  return <Badge variant="primary" {...props}>Nouveau</Badge>
}