'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BookOpen, Users, AlertTriangle, Calendar, Clock, MapPin, Monitor } from 'lucide-react'
import { Button, Card, Badge, Alert } from '@/components/ui-baclib'
import { useRole } from '../layout'

// Mock Data for Teacher
const TEACHER_COURSES = [
  {
    id: 1,
    title: 'Trigonométrie Avancée',
    status: 'En cours', // En cours / Complet / Annulé / Terminé
    students: 12,
    capacity: 15,
    date: '12 Juin',
    format: 'En ligne'
  },
  {
    id: 2,
    title: 'Physique : Mécanique',
    status: 'Terminé',
    students: 15,
    capacity: 15,
    date: '10 Juin',
    format: 'Présentiel'
  }
]

export default function CoursesPage() {
  const { role } = useRole()
  const [courses, setCourses] = useState(TEACHER_COURSES)

  // STUDENT VIEW (Empty State)
  if (role === 'student') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Mes Cours de soutien</h1>
        <div className="bg-background border border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium text-muted-foreground mb-6">
            Vous n’êtes inscrit à aucun cours pour le moment.
          </p>
          <Link href="/courses">
            <Button>
              Voir le catalogue
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // TEACHER VIEW
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mes Cours</h1>
        <Link href="/account/publish-course">
          <Button>Publier un cours</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {courses.map(course => (
          <Card key={course.id} className="p-0 overflow-hidden">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={course.status === 'Terminé' ? 'secondary' : 'default'}>
                      {course.status}
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      {course.format === 'En ligne' ? <Monitor className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                      {course.format}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold">{course.title}</h3>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground flex items-center gap-1 justify-end">
                    <Calendar className="h-4 w-4" />
                    {course.date}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-4 mt-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{course.students}/{course.capacity} élèves</span>
                </div>
                
                <div className="flex gap-2">
                   <Link href={`/account/courses/${course.id}`}>
                    <Button variant="outline" size="sm">
                      Gérer
                    </Button>
                   </Link>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
