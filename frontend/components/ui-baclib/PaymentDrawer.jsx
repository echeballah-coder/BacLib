'use client'

import { useState, useEffect } from 'react'
import { 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle,
  X,
  Loader2,
  Calendar,
  Shield,
  FileText,
  Zap,
  Star
} from 'lucide-react'
import { Button, Drawer, Alert, Badge } from '@/components/ui-baclib'
import { useToast } from '@/components/ui-baclib/Toast'
import { cn } from '@/lib/utils'

// Messages (STRICT)
const MESSAGES = {
  SUCCESS: 'Paiement réussi ! Votre pack Premium est maintenant disponible.',
  ERROR_FUNDS: '⚠ Paiement refusé : fonds insuffisants. Aucun débit n’a été effectué.',
  ERROR_EXPIRED: '⚠ Paiement refusé : carte expirée. Vérifiez vos informations ou essayez un autre moyen.',
  BLOCKED_LOGIN: '🔒 Connexion requise (Contenu Premium) – Vous devez être connecté pour accéder à ce contenu exclusif. Veuillez vous connecter ou créer un compte pour continuer. Rassurez-vous, l’inscription est gratuite et rapide.',
  BLOCKED_VERIFY: '⚠ Compte non vérifié – Votre adresse email n’est pas encore confirmée. Pour poursuivre, vérifiez votre boîte mail et cliquez sur le lien d’activation. Si nécessaire, vous pouvez renvoyer l’email de vérification. Votre compte sera activé sans frais dès la vérification.',
  REASSURANCE_SECURE: '🔒 Paiement sécurisé : Toutes les transactions sont protégées par un protocole de sécurité standard. BacLib ne conserve pas vos données bancaires.',
  REASSURANCE_ACCESS: 'Accès immédiat : Une fois le paiement validé, votre pack ou cours est disponible immédiatement sur votre compte. Les ressources restent accessibles jusqu’à la fin de l’année scolaire en cours.'
}

export default function PaymentDrawer({ 
  isOpen, 
  onClose, 
  item, 
  type = 'pack' // 'pack' or 'course'
}) {
  const { success: toastSuccess, error: toastError } = useToast()
  
  // States
  const [status, setStatus] = useState('idle') // idle, processing, success, error_funds, error_expired
  const [authStatus, setAuthStatus] = useState('authenticated') // authenticated, guest, unverified
  const [paymentMethod, setPaymentMethod] = useState('card')

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setStatus('idle')
      // Reset auth status to authenticated by default for the happy path, 
      // but allow toggling via dev tools
    }
  }, [isOpen])

  const handleValidate = async () => {
    // Check auth blocks first
    if (authStatus === 'guest') {
      return // UI handles the block display
    }
    if (authStatus === 'unverified') {
      return // UI handles the block display
    }

    setStatus('processing')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Default to success if no specific error selected in dev tools (which we might add later)
    // For now, let's just go to success
    setStatus('success')
    toastSuccess(MESSAGES.SUCCESS)
  }

  // Debug/Dev helpers to trigger specific states
  const triggerState = (newState) => {
    setStatus(newState)
    if (newState === 'success') toastSuccess(MESSAGES.SUCCESS)
    if (newState === 'error_funds') toastError(MESSAGES.ERROR_FUNDS)
    if (newState === 'error_expired') toastError(MESSAGES.ERROR_EXPIRED)
  }

  // Content for blocked states
  if (authStatus === 'guest') {
    return (
      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        title="Connexion requise"
        position="right"
        className="max-w-md"
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-6">
            <div className="p-6 bg-muted/30 rounded-xl text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Compte requis</h3>
              <p className="text-muted-foreground text-sm">
                {MESSAGES.BLOCKED_LOGIN}
              </p>
            </div>
            
            <div className="space-y-3">
              <Button className="w-full" onClick={() => alert('Redirection Login')}>
                Se connecter
              </Button>
              <Button variant="outline" className="w-full" onClick={() => alert('Redirection Register')}>
                Créer un compte
              </Button>
            </div>
          </div>
          
          {/* Dev Switcher */}
          <DevStateSwitcher setAuthStatus={setAuthStatus} setStatus={triggerState} />
        </div>
      </Drawer>
    )
  }

  if (authStatus === 'unverified') {
    return (
      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        title="Vérification requise"
        position="right"
        className="max-w-md"
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-6">
            <Alert variant="warning" title="Email non vérifié">
              {MESSAGES.BLOCKED_VERIFY}
            </Alert>
            
            <Button variant="outline" className="w-full">
              Renvoyer l'email de vérification
            </Button>
          </div>
          
          {/* Dev Switcher */}
          <DevStateSwitcher setAuthStatus={setAuthStatus} setStatus={triggerState} />
        </div>
      </Drawer>
    )
  }

  // Success View
  if (status === 'success') {
    return (
      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        title="Paiement réussi"
        position="right"
        className="max-w-md"
      >
        <div className="flex flex-col h-full text-center py-10 px-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-bold mb-4">Félicitations !</h2>
          <p className="text-muted-foreground mb-8">
            {MESSAGES.SUCCESS}
          </p>
          
          <div className="bg-muted/30 p-6 rounded-xl mb-8 text-left">
            <h4 className="font-semibold mb-2">Récapitulatif</h4>
            <div className="flex justify-between items-center text-sm mb-1">
              <span className="text-muted-foreground">Article :</span>
              <span className="font-medium">{item?.name || item?.title}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Montant payé :</span>
              <span className="font-medium">{item?.priceFormatted}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-8">
            {MESSAGES.REASSURANCE_ACCESS}
          </p>

          <Button className="w-full" onClick={onClose}>
            Accéder à mon contenu
          </Button>

          {/* Dev Switcher */}
          <div className="mt-auto pt-10">
            <DevStateSwitcher setAuthStatus={setAuthStatus} setStatus={triggerState} />
          </div>
        </div>
      </Drawer>
    )
  }

  // Default Payment View
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Finaliser la commande"
      position="right"
      className="max-w-md"
      footer={
        <div className="w-full space-y-3">
          <Button 
            className="w-full baclib-button-glow" 
            onClick={handleValidate}
            disabled={status === 'processing'}
          >
            {status === 'processing' ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Traitement...
              </>
            ) : (
              'VALIDER LE PAIEMENT'
            )}
          </Button>
          <Button 
            variant="ghost" 
            className="w-full" 
            onClick={onClose}
            disabled={status === 'processing'}
          >
            ANNULER
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Errors */}
        {status === 'error_funds' && (
          <Alert variant="error" title="Échec du paiement">
            {MESSAGES.ERROR_FUNDS}
          </Alert>
        )}
        {status === 'error_expired' && (
          <Alert variant="error" title="Échec du paiement">
            {MESSAGES.ERROR_EXPIRED}
          </Alert>
        )}

        {/* Summary Card */}
        <div className="bg-muted/30 p-4 rounded-xl border border-border/50">
          <h3 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wider">Récapitulatif</h3>
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-lg">{item?.name || item?.title}</h4>
              <p className="text-sm text-muted-foreground">{item?.duration || item?.format}</p>
            </div>
            <div className="text-right">
              <span className="font-bold text-xl text-primary">{item?.priceFormatted}</span>
            </div>
          </div>
          <div className="h-px bg-border my-3" />
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Total à payer</span>
            <span className="font-bold">{item?.priceFormatted}</span>
          </div>
        </div>

        {/* Payment Form (Mock) */}
        <div>
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Moyen de paiement
          </h3>
          
          <div className="space-y-4">
            {/* Card Number */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Numéro de carte</label>
              <div className="relative">
                <input 
                  type="text" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10"
                  placeholder="0000 0000 0000 0000"
                  defaultValue="4532 1234 5678 9012"
                />
                <CreditCard className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground">Expiration</label>
                <input 
                  type="text" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="MM/AA"
                  defaultValue="12/25"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground">CVC</label>
                <input 
                  type="text" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="123"
                  defaultValue="123"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Titulaire de la carte</label>
              <input 
                type="text" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Nom Prénom"
                defaultValue="Sarah Benali"
              />
            </div>
          </div>
        </div>

        {/* Reassurance */}
        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-lg border border-emerald-100">
            <Shield className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-800">
              {MESSAGES.REASSURANCE_SECURE}
            </p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-blue-50/50 rounded-lg border border-blue-100">
            <Zap className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-800">
              {MESSAGES.REASSURANCE_ACCESS}
            </p>
          </div>
        </div>

        {/* Dev Switcher */}
        <DevStateSwitcher setAuthStatus={setAuthStatus} setStatus={triggerState} />
      </div>
    </Drawer>
  )
}

// Helper for demo purposes
function DevStateSwitcher({ setAuthStatus, setStatus }) {
  if (process.env.NODE_ENV === 'production') return null

  return (
    <div className="mt-8 p-4 border border-dashed border-muted-foreground/30 rounded-lg bg-muted/10 opacity-50 hover:opacity-100 transition-opacity">
      <p className="text-xs font-mono text-muted-foreground mb-2 text-center">--- DEV CONTROLS ---</p>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <button onClick={() => setAuthStatus('authenticated')} className="p-1 border bg-white rounded">Auth: OK</button>
        <button onClick={() => setAuthStatus('guest')} className="p-1 border bg-white rounded">Auth: Guest</button>
        <button onClick={() => setAuthStatus('unverified')} className="p-1 border bg-white rounded">Auth: Unverified</button>
        <button onClick={() => setStatus('error_funds')} className="p-1 border bg-white rounded">Err: Funds</button>
        <button onClick={() => setStatus('error_expired')} className="p-1 border bg-white rounded">Err: Expired</button>
        <button onClick={() => setStatus('idle')} className="p-1 border bg-white rounded">Reset</button>
      </div>
    </div>
  )
}
