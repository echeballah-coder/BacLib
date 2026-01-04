'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, Library, Package, GraduationCap, LogIn, UserPlus, User, LogOut, MessageCircleQuestion } from 'lucide-react'

// Items du menu pour utilisateur non connecté
const MENU_ITEMS_GUEST = [
  { href: '/', label: 'Bibliothèque', icon: Library },
  { href: '/packs', label: 'Packs Premium', icon: Package },
  { href: '/courses', label: 'Cours de soutien', icon: GraduationCap },
  { type: 'divider' },
  { href: '/login', label: 'Se connecter', icon: LogIn },
  { href: '/register', label: "S'inscrire", icon: UserPlus },
]

// Items du menu pour utilisateur connecté
const MENU_ITEMS_LOGGED = [
  { href: '/', label: 'Bibliothèque', icon: Library },
  { href: '/packs', label: 'Packs Premium', icon: Package },
  { href: '/courses', label: 'Cours de soutien', icon: GraduationCap },
  { type: 'divider' },
  { href: '/account/dashboard', label: 'Mon compte', icon: User },
  { action: 'logout', label: 'DÉCONNEXION', icon: LogOut },
]

export default function HamburgerMenuDrawer({ isOpen, onClose, isLoggedIn = false }) {
  const pathname = usePathname()
  const drawerRef = useRef(null)

  // Fermer le menu quand on change de page
  useEffect(() => {
    onClose()
  }, [pathname])

  // Fermer le menu avec la touche Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  // Handler pour la déconnexion
  const handleLogout = () => {
    // TODO: Implémenter la déconnexion réelle
    console.log('Déconnexion...')
    onClose()
    // Rediriger vers l'accueil
    window.location.href = '/'
  }

  // Handler pour contacter le support
  const handleContactSupport = () => {
    // Ouvre l'email par défaut ou affiche un message
    window.location.href = 'mailto:support@baclib.fr?subject=Demande%20de%20support'
    onClose()
  }

  const menuItems = isLoggedIn ? MENU_ITEMS_LOGGED : MENU_ITEMS_GUEST

  if (!isOpen) return null

  return (
    <>
      {/* Overlay sombre */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 left-0 w-full max-w-xs bg-background z-50 shadow-xl transform transition-transform duration-300 ease-out"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
      >
        {/* Header du drawer */}
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-semibold text-lg">Menu</span>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
            aria-label="Fermer le menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation items */}
        <nav className="flex flex-col p-4">
          {menuItems.map((item, index) => {
            // Séparateur
            if (item.type === 'divider') {
              return <hr key={`divider-${index}`} className="my-3 border-border" />
            }

            const Icon = item.icon
            const isActive = pathname === item.href

            // Action (logout)
            if (item.action === 'logout') {
              return (
                <button
                  key={item.action}
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              )
            }

            // Lien normal
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}

          {/* Séparateur avant le support */}
          <hr className="my-3 border-border" />

          {/* Contacter le support (action, pas une route) */}
          <button
            onClick={handleContactSupport}
            className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
          >
            <MessageCircleQuestion className="h-5 w-5" />
            CONTACTER LE SUPPORT
          </button>
        </nav>
      </div>
    </>
  )
}
