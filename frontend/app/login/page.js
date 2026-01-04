'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AlertCircle, Lock, Loader2 } from 'lucide-react'
import { Button, Alert, Card } from '@/components/ui-baclib'
import { Input } from '@/components/ui-baclib/FormComponents'
import { ButtonLabels } from '@/lib/constants'

// Messages (STRICT)
const MESSAGES = {
  SUBTITLE: 'Connectez-vous à votre compte BacLib pour continuer.',
  LOADING: 'Connexion en cours…',
  ERROR_EMAIL: '⚠ Format d’email invalide (ex. « toto@exemple »).',
  ERROR_CREDS: '⚠ Email ou mot de passe incorrect – Veuillez vérifier vos identifiants.',
  ERROR_NETWORK: '⚠ Échec de connexion – Veuillez réessayer plus tard.',
  FORGOT_PASSWORD: 'Mot de passe oublié ?'
}

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [globalError, setGlobalError] = useState(null)

  const validate = () => {
    const newErrors = {}
    
    // Email validation
    if (!formData.email) {
      newErrors.email = '⚠ Ce champ est requis'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = MESSAGES.ERROR_EMAIL
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = '⚠ Ce champ est requis'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setGlobalError(null)

    if (!validate()) return

    setIsLoading(true)

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock validation logic
      if (formData.email === 'error@test.com') {
        throw new Error('network')
      }
      if (formData.password === 'wrong') {
        setGlobalError(MESSAGES.ERROR_CREDS)
      } else {
        // Success
        router.push('/account/dashboard')
      }
    } catch (err) {
      if (err.message === 'network') {
        setGlobalError(MESSAGES.ERROR_NETWORK)
      } else {
        setGlobalError(MESSAGES.ERROR_CREDS)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear field specific error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 bg-muted/10">
      <div className="w-full max-w-md">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Connexion</h1>
          <p className="text-muted-foreground">
            {MESSAGES.SUBTITLE}
          </p>
        </div>

        <Card className="p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Global Error Alert */}
            {globalError && (
              <Alert variant="error" title="Erreur">
                {globalError}
              </Alert>
            )}

            {/* Email Field */}
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="exemple@email.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              disabled={isLoading}
              required
            />

            {/* Password Field */}
            <div className="space-y-1">
              <Input
                label="Mot de passe"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                disabled={isLoading}
                required
              />
              <div className="flex justify-end">
                <Link 
                  href="/forgot-password" 
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {MESSAGES.FORGOT_PASSWORD}
                </Link>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <Button 
                type="submit" 
                className="w-full baclib-button-glow"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {MESSAGES.LOADING}
                  </>
                ) : (
                  'SE CONNECTER'
                )}
              </Button>
              
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full"
                onClick={() => router.back()}
                disabled={isLoading}
              >
                {ButtonLabels.ANNULER}
              </Button>
            </div>

          </form>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Pas encore de compte ?{' '}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            S'inscrire gratuitement
          </Link>
        </p>
      </div>
    </div>
  )
}
