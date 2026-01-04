'use client'

import Link from 'next/link'
import { 
  CheckCircle2, 
  PlayCircle, 
  Heart, 
  Package, 
  BookOpen, 
  User, 
  TrendingUp,
  Users,
  PenSquare,
  LogOut
} from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui-baclib'
import { useRole } from '../layout'

// STRICT TEXTS
const TEXTS = {
  STUDENT: {
    WELCOME: 'Bonjour Sarah ! Bienvenue sur votre espace personnel.',
    VERIFIED: 'Compte vérifié',
    ACTIONS: [
      { label: 'Continuer mes révisions', icon: PlayCircle, href: '/account/dashboard' }, // Assuming this links to some study page
      { label: 'Mes Favoris', icon: Heart, href: '/account/favorites' },
      { label: 'Mes Packs Premium', icon: Package, href: '/account/packs' },
      { label: 'Mes Cours de soutien', icon: BookOpen, href: '/account/courses' },
      { label: 'Profil', icon: User, href: '/account/profile' },
    ]
  },
  TEACHER: {
    STATS: '2 cours actifs – 15 élèves inscrits – Gains estimés : 30 000 DA',
    ACTIONS: [
      { label: 'PUBLIER LE COURS', icon: PenSquare, href: '/account/publish-course', primary: true },
      { label: 'MES COURS', icon: BookOpen, href: '/account/courses', primary: false },
      { label: 'DÉCONNEXION', icon: LogOut, href: '/', primary: false, danger: true },
    ]
  }
}

export default function DashboardPage() {
  const { role } = useRole()

  // --- TEACHER VIEW ---
  if (role === 'teacher') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Tableau de bord</h1>
        
        {/* Stats Card */}
        <Card className="p-6 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-lg">{TEXTS.TEACHER.STATS}</p>
            </div>
          </div>
        </Card>

        {/* Actions Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {TEXTS.TEACHER.ACTIONS.map((action, i) => (
            <Link key={i} href={action.href} className="block h-full">
              <Card className={`h-full p-6 flex flex-col items-center justify-center text-center gap-3 transition-all hover:shadow-md hover:-translate-y-1 ${
                action.danger ? 'hover:border-red-200 hover:bg-red-50/50' : ''
              }`}>
                <action.icon className={`h-8 w-8 ${
                  action.danger ? 'text-red-500' : 
                  action.primary ? 'text-primary' : 'text-muted-foreground'
                }`} />
                <span className={`font-semibold ${
                  action.danger ? 'text-red-600' : 'text-foreground'
                }`}>
                  {action.label}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    )
  }

  // --- STUDENT VIEW ---
  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-background rounded-xl border p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold mb-2">
              {TEXTS.STUDENT.WELCOME}
            </h1>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium">
              <CheckCircle2 className="h-4 w-4" />
              {TEXTS.STUDENT.VERIFIED}
            </div>
          </div>
          {/* Avatar decoration */}
          <div className="hidden sm:block">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-violet-500 rounded-full opacity-20" />
          </div>
        </div>
      </div>

      {/* Dashboard Entries Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Accès rapide</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEXTS.STUDENT.ACTIONS.map((action, i) => (
            <Link key={i} href={action.href} className="block h-full">
              <Card className="h-full p-6 flex items-center gap-4 transition-all hover:shadow-md hover:border-primary/50 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <action.icon className="h-6 w-6" />
                </div>
                <span className="font-semibold text-lg">{action.label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
