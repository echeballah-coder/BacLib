'use client'

import { forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

// Variantes de boutons
const buttonVariants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border',
  ghost: 'text-foreground hover:bg-muted',
  link: 'text-primary underline-offset-4 hover:underline p-0 h-auto',
  destructive: 'bg-destructive text-white hover:bg-destructive/90 shadow-sm',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground',
  premium: 'baclib-premium-gradient text-white shadow-lg hover:shadow-xl hover:opacity-90',
}

const buttonSizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'h-10 w-10',
}

const Button = forwardRef(function Button(
  {
    className,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    loadingText,
    disabled,
    children,
    href,
    ...props
  },
  ref
) {
  const isDisabled = disabled || isLoading
  const Comp = href ? Link : 'button'

  const commonProps = {
    ref,
    className: cn(
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      buttonVariants[variant],
      buttonSizes[size],
      className
    ),
    ...props
  }

  // Handle Link specifics
  if (href) {
    return (
      <Link href={href} {...commonProps} aria-disabled={isDisabled}>
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {isLoading && loadingText ? loadingText : children}
      </Link>
    )
  }

  // Handle Button specifics
  return (
    <button type="button" disabled={isDisabled} {...commonProps}>
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {isLoading && loadingText ? loadingText : children}
    </button>
  )
})

export default Button
