'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Shield,
  ArrowLeft
} from 'lucide-react'
import { Button, Card, Badge, Modal, Alert } from '@/components/ui-baclib'
import { useToast } from '@/components/ui-baclib/Toast'
import { useRole } from '../../layout'

// MOCK DATA
const COURSE_DETAILS = {
  id: 1,
  title: 'Trigonométrie Avancée',
  status: 'En cours',
  date: '12 Juin 2026',
  time: '14:00 - 16:00',
  location: 'En ligne (Zoom)',
  students: [
    { id: 1, name: 'Sarah Benali', status: 'present' },
    { id: 2, name: 'Mohamed Amine', status: 'absent' },
    { id: 3, name: 'Yasmine K.', status: 'present' },
    { id: 4, name: 'Karim T.', status: 'present' },
  ]
}

const MESSAGES = {
  CANCEL_CONFIRM_TITLE: 'Annuler ce cours ?',
  CANCEL_CONFIRM_DESC: 'Êtes-vous sûr de vouloir annuler ce cours ? Cette action est irréversible.',
  CANCEL_SUCCESS: 'Cours annulé – Tous les inscrits seront remboursés.',
  REASSURANCE: 'Politique claire : En cas d’annulation d’un cours par l’enseignant, vous serez remboursé intégralement sans démarche de votre part. Consultez notre FAQ ou contactez le support pour toute question sur le droit d’accès ou la procédure d’annulation.'
}

export default function CourseManagePage({ params }) {
  const router = useRouter()
  const { role } = useRole()
  const { success } = useToast()
  
  const [course, setCourse] = useState(COURSE_DETAILS)
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false)
  const [isCancelled, setIsCancelled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Redirect if student (optional, but good for UX)
  if (role === 'student') {
    return (
      <div className="p-8 text-center">
        <p>Accès réservé aux enseignants.</p>
        <Button className="mt-4" onClick={() => router.push('/account/dashboard')}>
          Retour
        </Button>
      </div>
    )
  }

  const handleCancelCourse = async () => {
    setIsLoading(true)
    // Simulate API
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsCancelled(true)
    setIsCancelModalOpen(false)
    setIsLoading(false)
  }

  const togglePresence = (studentId) => {
    if (isCancelled) return
    setCourse(prev => ({
      ...prev,
      students: prev.students.map(s => 
        s.id === studentId 
          ? { ...s, status: s.status === 'present' ? 'absent' : 'present' }
          : s
      )
    }))
  }

  if (isCancelled) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>

        <Alert variant="warning" title="Cours annulé">
          {MESSAGES.CANCEL_SUCCESS}
        </Alert>

        <Card className="p-6 opacity-75">
          <h1 className="text-2xl font-bold mb-2 strike-through decoration-red-500">
            {course.title}
          </h1>
          <Badge variant="destructive">Annulé</Badge>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <Button variant="ghost" onClick={() => router.back()} className="mb-4 -ml-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{course.title}</h1>
            <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200">
              {course.status}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {course.date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {course.time}
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {course.location}
            </div>
          </div>
        </div>
        
        <Button 
          variant="destructive" 
          onClick={() => setIsCancelModalOpen(true)}
        >
          ANNULER CE COURS
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Main Content: Students List */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center justify-between">
              <span>Liste des inscrits</span>
              <span className="text-sm font-normal text-muted-foreground">
                {course.students.length} élèves
              </span>
            </h2>

            <div className="space-y-2">
              {course.students.map(student => (
                <div 
                  key={student.id} 
                  className="flex items-center justify-between p-3 rounded-lg border bg-muted/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-xs">
                      {student.name.charAt(0)}
                    </div>
                    <span className="font-medium">{student.name}</span>
                  </div>
                  
                  <button
                    onClick={() => togglePresence(student.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      student.status === 'present'
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                    }`}
                  >
                    {student.status === 'present' ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        Présent
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" />
                        Absent
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar: Reassurance */}
        <div className="space-y-6">
          <Card className="p-5 bg-blue-50/50 border-blue-100">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 text-sm mb-1">Politique d'annulation</h3>
                <p className="text-xs text-blue-800 leading-relaxed">
                  {MESSAGES.REASSURANCE}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <Modal.Confirm
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelCourse}
        title={MESSAGES.CANCEL_CONFIRM_TITLE}
        description={MESSAGES.CANCEL_CONFIRM_DESC}
        confirmText="CONFIRMER"
        cancelText="ANNULER"
        variant="destructive"
        isLoading={isLoading}
      />
    </div>
  )
}
