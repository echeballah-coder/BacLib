'use client'

import Link from 'next/link'
import { Package, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui-baclib'

export default function PacksPage() {
  // Mock empty state
  const hasPacks = false

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Mes Packs Premium</h1>
      
      {!hasPacks ? (
        <div className="bg-background border border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium text-muted-foreground mb-6">
            Vous n’avez pas encore acheté de pack Premium.
          </p>
          <Link href="/packs">
            <Button className="baclib-button-glow">
              ACCÉDER AU PACK
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div>Liste des packs...</div>
      )}
    </div>
  )
}
