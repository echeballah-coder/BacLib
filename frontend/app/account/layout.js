'use client'

import { useState, createContext, useContext, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  User, 
  Heart, 
  Package, 
  BookOpen, 
  PenSquare,
  LogOut,
  GraduationCap,
  School
} from 'lucide-react'
import { Button } from '@/components/ui-baclib'

// Create Context
const RoleContext = createContext({
  role: 'student', // 'student' | 'teacher'
  toggleRole: () => {}
})

export const useRole = () => useContext(RoleContext)

export default function AccountLayout({ children }) {
  const pathname = usePathname()
  const router = useRouter()
  const [role, setRole] = useState('student')

  // Navigation Items based on Role
  const navItems = role === 'student' ? [
    { href: '/account/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { href: '/account/profile', label: 'Profil', icon: User },
    { href: '/account/favorites', label: 'Mes Favoris', icon: Heart },
    { href: '/account/packs', label: 'Mes Packs Premium', icon: Package },
    { href: '/account/courses', label: 'Mes Cours de soutien', icon: BookOpen },
  ] : [
    { href: '/account/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { href: '/account/profile', label: 'Profil', icon: User },
    { href: '/account/publish-course', label: 'Publier un cours', icon: PenSquare },
    { href: '/account/courses', label: 'Mes Cours', icon: BookOpen },
  ]

  const toggleRole = () => {
    const newRole = role === 'student' ? 'teacher' : 'student'
    setRole(newRole)
    router.push('/account/dashboard') // Reset to dashboard on switch
  }

  return (
    <RoleContext.Provider value={{ role, toggleRole }}>
      <div className="min-h-screen bg-muted/10 pb-12">
        <div className="baclib-container pt-8">
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 shrink-0 space-y-6">
              
              {/* User Info Card */}
              <div className="bg-background rounded-xl border p-4 flex items-center gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold truncate">
                    {role === 'student' ? 'Sarah Etudiante' : 'Prof. Martin'}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {role === 'student' ? 'Élève Terminale' : 'Enseignant'}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="bg-background rounded-xl border p-2 shadow-sm">
                <ul className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                            isActive
                              ? 'bg-primary/10 text-primary'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}
                  
                  {/* Logout (Visual only) */}
                  <li className="pt-2 mt-2 border-t">
                    <button
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      onClick={() => router.push('/')}
                    >
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </button>
                  </li>
                </ul>
              </nav>

              {/* Dev Role Switcher */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-blue-800 mb-2 text-center uppercase tracking-wide">
                  Mode Démo
                </p>
                <Button 
                  onClick={toggleRole}
                  variant="outline" 
                  size="sm"
                  className="w-full bg-white text-xs"
                >
                  {role === 'student' ? (
                    <>
                      <School className="mr-2 h-3 w-3" />
                      Passer en Vue Prof
                    </>
                  ) : (
                    <>
                      <GraduationCap className="mr-2 h-3 w-3" />
                      Passer en Vue Élève
                    </>
                  )}
                </Button>
              </div>

            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              {children}
            </main>
          </div>
        </div>
      </div>
    </RoleContext.Provider>
  )
}
