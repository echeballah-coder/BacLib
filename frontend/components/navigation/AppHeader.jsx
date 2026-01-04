'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, ArrowLeft, User, BookOpen, Sparkles } from 'lucide-react'
import HamburgerMenuDrawer from './HamburgerMenuDrawer'
import BackButton from './BackButton'

// Routes considérées comme "en profondeur"
const DEEP_ROUTES = [
  '/login',
  '/register',
  '/verify-email',
  '/account/profile',
  '/account/favorites',
  '/account/packs',
  '/account/courses',
  '/account/publish-course',
  '/account/suspended',
]

// Routes qui montrent le profil
const ACCOUNT_ROUTES = [
  '/account/dashboard',
  '/account/profile',
  '/account/favorites',
  '/account/packs',
  '/account/courses',
  '/account/publish-course',
]

export default function AppHeader({ isLoggedIn = false }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const isDeepRoute = DEEP_ROUTES.some(route => pathname.startsWith(route)) ||
    (pathname.split('/').filter(Boolean).length >= 4)

  const isAccountRoute = ACCOUNT_ROUTES.some(route => pathname.startsWith(route))
  const isCourseDetail = pathname.match(/\/account\/courses\/[^/]+$/)
  const showBackButton = isDeepRoute || isCourseDetail

  return (
    <>
      <header className="baclib-header">
        <div className="baclib-container h-full">
          <div className="flex items-center justify-between h-full">
            {/* Partie gauche */}
            <div className="flex items-center gap-3">
              {showBackButton ? (
                <BackButton />
              ) : (
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="p-2 -ml-2 text-foreground hover:bg-muted rounded-lg transition-colors"
                  aria-label="Ouvrir le menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              )}

              {/* Logo BacLib moderne */}
              <Link 
                href="/" 
                className="flex items-center gap-2.5"
                aria-label="ACCUEIL"
              >
                <div className="w-8 h-8 rounded-lg baclib-premium-gradient flex items-center justify-center">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight hidden sm:inline">
                  Bac<span className="text-primary">Lib</span>
                </span>
              </Link>
            </div>

            {/* Navigation centrale - Desktop */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${pathname === '/' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}>
                Bibliothèque
              </Link>
              <Link href="/packs" className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${pathname === '/packs' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}>
                <Sparkles className="h-3.5 w-3.5" />
                Packs Premium
              </Link>
              <Link href="/courses" className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${pathname === '/courses' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}>
                Cours de soutien
              </Link>
            </nav>

            {/* Partie droite */}
            <div className="flex items-center gap-2">
              {isLoggedIn || isAccountRoute ? (
                <Link
                  href="/account/dashboard"
                  className="p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
                  aria-label="Mon compte"
                >
                  <User className="h-5 w-5" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Se connecter
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
                  >
                    S'inscrire
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <HamburgerMenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        isLoggedIn={isLoggedIn || isAccountRoute}
      />
    </>
  )
}