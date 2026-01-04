import { cn } from '@/lib/utils'

const cardVariants = {
  default: 'bg-card border shadow-sm',
  elevated: 'bg-card border shadow-md',
  interactive: 'bg-card border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer',
  premium: 'baclib-premium-section',
  ghost: 'bg-transparent',
}

export default function Card({
  className,
  variant = 'default',
  children,
  onClick,
  ...props
}) {
  const Component = onClick ? 'button' : 'div'
  
  return (
    <Component
      className={cn(
        'rounded-xl p-4 sm:p-5',
        cardVariants[variant],
        onClick && 'text-left w-full',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </Component>
  )
}

// Sous-composants
Card.Header = function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  )
}

Card.Title = function CardTitle({ className, children, ...props }) {
  return (
    <h3 className={cn('text-lg font-semibold text-foreground tracking-tight', className)} {...props}>
      {children}
    </h3>
  )
}

Card.Description = function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn('text-sm text-muted-foreground mt-1', className)} {...props}>
      {children}
    </p>
  )
}

Card.Content = function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  )
}

Card.Footer = function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn('mt-4 pt-4 border-t flex items-center gap-3', className)} {...props}>
      {children}
    </div>
  )
}