'use client'

import { useState } from 'react'
import { Save } from 'lucide-react'
import { Button, Card, EmptyState, Alert } from '@/components/ui-baclib'
import { Input, Textarea } from '@/components/ui-baclib/FormComponents'
import { useRole } from '../layout'

export default function ProfilePage() {
  const { role } = useRole()
  const [isSaved, setIsSaved] = useState(false)
  
  // Usually populate with data, but here mock empty state first
  const [isEmpty, setIsEmpty] = useState(true)

  const handleSave = (e) => {
    e.preventDefault()
    setIsSaved(true)
    setIsEmpty(false)
    setTimeout(() => setIsSaved(false), 3000)
  }

  // Initial Empty State (Mocking "Not configured yet")
  if (isEmpty) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Mon Profil</h1>
        
        <Alert variant="info" title="Profil incomplet">
          Vous n’avez pas encore configuré votre profil.
        </Alert>

        <Card className="p-6">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Prénom" defaultValue="Sarah" />
              <Input label="Nom" defaultValue="Etudiante" />
              <Input label="Email" defaultValue="sarah@exemple.com" disabled />
              <Input label="Téléphone" placeholder="05 50 ..." />
            </div>
            
            <div className="flex justify-end">
              <Button type="submit" className="baclib-button-glow">
                <Save className="mr-2 h-4 w-4" />
                ENREGISTRER
              </Button>
            </div>
          </form>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Mon Profil</h1>
      {isSaved && (
        <Alert variant="success" onClose={() => setIsSaved(false)}>
          Modifications enregistrées avec succès.
        </Alert>
      )}
      <Card className="p-6">
        {/* Form content */}
        <p>Profil configuré.</p>
      </Card>
    </div>
  )
}
