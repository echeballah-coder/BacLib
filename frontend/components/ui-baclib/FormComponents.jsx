'use client'

import { forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Eye, EyeOff } from 'lucide-react'

// Messages d'erreur de formulaire
export const FieldErrors = {
  REQUIS: '⚠ Ce champ est requis',
  EMAIL_INVALIDE: '⚠ Format d\'email invalide',
  MOT_DE_PASSE_COURT: '⚠ Mot de passe trop court (min. 8 caractères)',
}

// Input
export const Input = forwardRef(function Input(
  {
    className,
    type = 'text',
    label,
    error,
    helperText,
    required,
    ...props
  },
  ref
) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          type={inputType}
          className={cn(
            'flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm',
            'placeholder:text-muted-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error ? 'border-error focus-visible:ring-error' : 'border-input',
            isPassword && 'pr-10',
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && <FieldError>{error}</FieldError>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </div>
  )
})

// Select
export const Select = forwardRef(function Select(
  {
    className,
    label,
    error,
    helperText,
    required,
    options = [],
    placeholder = 'Sélectionner...',
    ...props
  },
  ref
) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <select
        ref={ref}
        className={cn(
          'flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-error focus-visible:ring-error' : 'border-input',
          className
        )}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <FieldError>{error}</FieldError>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </div>
  )
})

// Checkbox
export const Checkbox = forwardRef(function Checkbox(
  {
    className,
    label,
    error,
    helperText,
    ...props
  },
  ref
) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          ref={ref}
          type="checkbox"
          className={cn(
            'h-4 w-4 mt-0.5 rounded border-input text-primary',
            'focus:ring-2 focus:ring-ring focus:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-error',
            className
          )}
          {...props}
        />
        {label && (
          <span className="text-sm text-foreground">{label}</span>
        )}
      </label>
      {error && <FieldError>{error}</FieldError>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </div>
  )
})

// Helper Text
export function HelperText({ className, children }) {
  return (
    <p className={cn('text-xs text-muted-foreground', className)}>
      {children}
    </p>
  )
}

// Field Error
export function FieldError({ className, children }) {
  return (
    <p className={cn('text-xs text-error', className)}>
      {children}
    </p>
  )
}

// Textarea
export const Textarea = forwardRef(function Textarea(
  {
    className,
    label,
    error,
    helperText,
    required,
    rows = 4,
    ...props
  },
  ref
) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          'flex w-full rounded-md border bg-background px-3 py-2 text-sm',
          'placeholder:text-muted-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50 resize-none',
          error ? 'border-error focus-visible:ring-error' : 'border-input',
          className
        )}
        {...props}
      />
      {error && <FieldError>{error}</FieldError>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </div>
  )
})
