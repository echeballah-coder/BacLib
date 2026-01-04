'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PenSquare, Calendar, Loader2 } from 'lucide-react'
import { Button, Card, Alert } from '@/components/ui-baclib'
import { Input, Textarea, Select } from '@/components/ui-baclib/FormComponents'
import { useToast } from '@/components/ui-baclib/Toast'

export default function PublishCoursePage() {
  const router = useRouter()
  const { success } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsLoading(false)
    success('Votre cours a été publié.') // EXACT TOAST
    router.push('/account/courses')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <PenSquare className="h-6 w-6 text-primary" />
        Publier un cours
      </h1>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Titre du cours" 
            placeholder="Ex: Stage intensif de Maths" 
            required 
          />
          
          <div className="grid grid-cols-2 gap-4">
             <Select 
              label="Matière"
              options={[
                { value: 'maths', label: 'Mathématiques' },
                { value: 'physique', label: 'Physique' },
              ]}
              required
            />
             <Select 
              label="Filière"
              options={[
                { value: 'science', label: 'Scientifique' },
                { value: 'philo', label: 'Lettres & Philo' },
              ]}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Select 
              label="Format"
              options={[
                { value: 'online', label: 'En ligne' },
                { value: 'presentiel', label: 'Présentiel' },
              ]}
              required
            />
             <Input 
              label="Prix (DA)" 
              type="number"
              placeholder="Ex: 2000" 
              required 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Input 
              label="Dates" 
              placeholder="Ex: 12-14 Juin" 
              required 
            />
             <Input 
              label="Capacité max." 
              type="number"
              placeholder="Ex: 15" 
              required 
            />
          </div>

          <Textarea 
            label="Description" 
            placeholder="Détails du programme..."
            required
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
                  Publication...
                </>
              ) : (
                'PUBLIER LE COURS'
              )}
            </Button>
          </div>

        </form>
      </Card>
    </div>
  )
}
