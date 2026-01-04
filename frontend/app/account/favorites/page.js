'use client'

import { Heart, Trash2 } from 'lucide-react'
import { Button, EmptyState } from '@/components/ui-baclib'

export default function FavoritesPage() {
  // Mock empty state
  const hasFavorites = false

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Mes Favoris</h1>
      
      {!hasFavorites ? (
        <div className="bg-background border border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium text-muted-foreground mb-6">
            Vous n’avez pas encore ajouté de favoris.
          </p>
          <div className="flex gap-4">
            <Button variant="outline">
              AJOUTER AUX FAVORIS
            </Button>
            <Button variant="ghost" disabled>
              RETIRER DES FAVORIS
            </Button>
          </div>
        </div>
      ) : (
        <div>Liste des favoris...</div>
      )}
    </div>
  )
}
