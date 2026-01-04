'use client'

import Link from 'next/link'
import { CheckCircle2, Mail } from 'lucide-react'
import { Button, Card } from '@/components/ui-baclib'

// Messages (STRICT)
const MESSAGES = {
  TITLE: 'Compte vérifié !',
  SUBTITLE: 'Votre adresse email a bien été confirmée.',
  SENT_MSG: 'Un email de confirmation vous a été envoyé.',
}

export default function VerifyEmailPage({ searchParams }) {
  // Mock logic: ?success=true -> Verified, else -> Sent
  // Note: In Next.js App Router, searchParams is a prop to page
  const isVerified = searchParams?.success === 'true'

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 bg-muted/10">
      <div className="w-full max-w-md">
        <Card className="p-8 text-center shadow-xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in">
            {isVerified ? (
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            ) : (
              <Mail className="h-10 w-10 text-green-600" />
            )}
          </div>
          
          <h1 className="text-2xl font-bold mb-4">
            {isVerified ? MESSAGES.TITLE : 'Vérifiez votre email'}
          </h1>
          
          <p className="text-muted-foreground mb-8 text-lg">
            {isVerified ? MESSAGES.SUBTITLE : MESSAGES.SENT_MSG}
          </p>
          
          <div className="space-y-3">
            <Link href="/login" className="block w-full">
              <Button className="w-full">
                Se connecter
              </Button>
            </Link>
            
            {!isVerified && (
              <Button variant="ghost" className="w-full" onClick={() => alert('Email renvoyé !')}>
                Renvoyer l'email
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
