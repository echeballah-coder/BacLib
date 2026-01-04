import './globals.css'
import AppHeader from '@/components/navigation/AppHeader'
import { ToastProvider } from '@/components/ui-baclib/Toast'

export const metadata = {
  title: 'BacLib - Bibliothèque éducative',
  description: 'Ressources éducatives gratuites et premium pour réussir le Bac',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <ToastProvider>
          <AppHeader isLoggedIn={false} />
          <main className="baclib-main">
            {children}
          </main>
        </ToastProvider>
      </body>
    </html>
  )
}
