'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { UserPlus, Loader2, CheckCircle2, Shield } from 'lucide-react'
import { Button, Alert, Card } from '@/components/ui-baclib'
import { Input } from '@/components/ui-baclib/FormComponents'

// Messages (STRICT)
const MESSAGES = {
  SUBTITLE: 'Créez votre compte pour accéder aux ressources.',
  SUCCESS_TITLE: 'Inscription réussie',
  SUCCESS_MSG: 'Un lien de vérification a été envoyé à votre email. Cliquez sur ce lien pour activer votre compte.',
  REASSURANCE: '🔒 Vos données sont protégées et confidentielles.',
  ERROR_PASSWORD: '⚠ Le mot de passe doit contenir au moins 8 caractères.',
  ERROR_REQUIRED: '⚠ Ce champ est requis',
  ERROR_EMAIL: '⚠ Format d’email invalide',
}

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validate = () => {
    const newErrors = {}
    
    if (!formData.firstName.trim()) newErrors.firstName = MESSAGES.ERROR_REQUIRED
    if (!formData.lastName.trim()) newErrors.lastName = MESSAGES.ERROR_REQUIRED
    
    if (!formData.email) {
      newErrors.email = MESSAGES.ERROR_REQUIRED
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = MESSAGES.ERROR_EMAIL
    }

    if (!formData.password) {
      newErrors.password = MESSAGES.ERROR_REQUIRED
    } else if (formData.password.length < 8) {
      newErrors.password = MESSAGES.ERROR_PASSWORD
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validate()) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
    }, 1500)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 bg-muted/10">
        <div className="w-full max-w-md">
          <Card className="p-8 text-center shadow-xl">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-bold mb-4">{MESSAGES.SUCCESS_TITLE}</h2>
            
            <Alert variant="success" className="mb-8 text-left">
              {MESSAGES.SUCCESS_MSG}
            </Alert>
            
            <Button className="w-full" onClick={() => alert('Email renvoyé !')}>
              RENVOYER L’EMAIL
            </Button>
            
            <p className="mt-6 text-sm text-muted-foreground">
              <Link href="/login" className="text-primary hover:underline">
                Retour à la connexion
              </Link>
            </p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 bg-muted/10">
      <div className="w-full max-w-md">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <UserPlus className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Créer un compte</h1>
          <p className="text-muted-foreground">
            {MESSAGES.SUBTITLE}
          </p>
        </div>

        <Card className="p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Prénom"
                name="firstName"
                placeholder="Ex: Sarah"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
                disabled={isLoading}
                required
              />
              <Input
                label="Nom"
                name="lastName"
                placeholder="Ex: Benali"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
                disabled={isLoading}
                required
              />
            </div>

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

            <Input
              label="Téléphone (optionnel)"
              name="phone"
              type="tel"
              placeholder="05 50 ..."
              value={formData.phone}
              onChange={handleChange}
              disabled={isLoading}
            />

            <Input
              label="Mot de passe"
              name="password"
              type="password"
              placeholder="Min. 8 caractères"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              disabled={isLoading}
              required
              helperText="Le mot de passe doit contenir au moins 8 caractères."
            />

            <div className="pt-2">
              <Button 
                type="submit" 
                className="w-full baclib-button-glow"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Création en cours...
                  </>
                ) : (
                  'CRÉER UN COMPTE'
                )}
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground bg-muted/30 p-2 rounded-lg">
              <Shield className="h-3 w-3" />
              {MESSAGES.REASSURANCE}
            </div>

          </form>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Vous avez déjà un compte ?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  )
}
