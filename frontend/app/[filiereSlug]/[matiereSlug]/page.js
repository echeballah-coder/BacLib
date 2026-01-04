'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  BookOpen, 
  FileText, 
  PenTool, 
  ClipboardList, 
  ScrollText, 
  Lightbulb,
  ChevronRight,
  ArrowLeft,
  GraduationCap,
  Sparkles
} from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui-baclib'
import { ButtonLabels, formatSlug } from '@/lib/constants'

// Catégories de contenu (EXACTES)
const CATEGORIES = [
  { 
    id: 'cours', 
    label: 'Cours complets', 
    icon: BookOpen,
    color: 'bg-blue-500',
    colorLight: 'bg-blue-50',
    colorText: 'text-blue-600',
    description: 'Leçons complètes et structurées',
    count: '45+ ressources'
  },
  { 
    id: 'fiches', 
    label: 'Fiches de révision', 
    icon: FileText,
    color: 'bg-emerald-500',
    colorLight: 'bg-emerald-50',
    colorText: 'text-emerald-600',
    description: 'Synthèses pour réviser efficacement',
    count: '30+ fiches'
  },
  { 
    id: 'exercices', 
    label: 'Exercices corrigés', 
    icon: PenTool,
    color: 'bg-orange-500',
    colorLight: 'bg-orange-50',
    colorText: 'text-orange-600',
    description: 'Entraînement avec corrections détaillées',
    count: '120+ exercices'
  },
  { 
    id: 'examens', 
    label: 'Examens blancs', 
    icon: ClipboardList,
    color: 'bg-rose-500',
    colorLight: 'bg-rose-50',
    colorText: 'text-rose-600',
    description: 'Sujets pour vous tester en conditions réelles',
    count: '15+ examens'
  },
  { 
    id: 'annales', 
    label: 'Annales Bac', 
    icon: ScrollText,
    color: 'bg-violet-500',
    colorLight: 'bg-violet-50',
    colorText: 'text-violet-600',
    description: 'Sujets et corrigés des années précédentes',
    count: '50+ annales'
  },
  { 
    id: 'methodologie', 
    label: 'Méthodologie', 
    icon: Lightbulb,
    color: 'bg-amber-500',
    colorLight: 'bg-amber-50',
    colorText: 'text-amber-600',
    description: 'Conseils et méthodes pour réussir',
    count: '20+ guides'
  },
]

// Mapping filières
const FILIERES_LABELS = {
  'sciences-experimentales': 'Sciences Expérimentales',
  'mathematiques': 'Mathématiques',
  'sciences-techniques': 'Sciences Techniques',
  'gestion-economie': 'Gestion et Économie',
  'lettres-philosophie': 'Lettres et Philosophie',
  'langues-etrangeres': 'Langues Étrangères',
}

export default function MatierePage({ params }) {
  const { filiereSlug, matiereSlug } = params
  const router = useRouter()
  
  const filiereLabel = FILIERES_LABELS[filiereSlug] || formatSlug(filiereSlug)
  const matiereLabel = formatSlug(matiereSlug)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 via-background to-background pt-8 pb-12 sm:pt-12 sm:pb-16">
        {/* Background decoration */}
        <div className="absolute inset-0 baclib-dot-pattern opacity-30" />
        
        <div className="baclib-container relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground transition-colors">
              Accueil
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/#bibliotheque" className="hover:text-foreground transition-colors">
              {filiereLabel}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{matiereLabel}</span>
          </nav>

          {/* Back button */}
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </button>

          {/* Title */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl baclib-premium-gradient flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <Badge variant="primary" className="mb-1">{filiereLabel}</Badge>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  {matiereLabel}
                </h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground">
              Accédez gratuitement à toutes les ressources pédagogiques pour {matiereLabel.toLowerCase()}.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="baclib-container py-8 sm:py-12 flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Catégories de ressources
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              6 catégories disponibles • Accès gratuit
            </p>
          </div>
          <Badge.Gratuit />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORIES.map((category, index) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                href={`/${filiereSlug}/${matiereSlug}/${category.id}`}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="baclib-card h-full p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border-2 border-transparent hover:border-primary/20">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {category.description}
                  </p>

                  {/* Action */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className={`text-sm font-medium ${category.colorText}`}>
                      Accès gratuit
                    </span>
                    <Button variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-white transition-colors">
                      {ButtonLabels.VOIR}
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Premium Banner */}
      <section className="baclib-container pb-12 sm:pb-16">
        <Link href="/packs" className="block group">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-violet-500/10 to-primary/10 border border-primary/20 p-6 sm:p-8">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            
            <div className="relative flex flex-col sm:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl baclib-premium-gradient flex items-center justify-center shrink-0">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              
              <div className="flex-1 text-center sm:text-left">
                <Badge.Premium className="mb-2" />
                <h3 className="text-xl font-bold text-foreground mb-1">
                  Débloquez plus de ressources en {matiereLabel}
                </h3>
                <p className="text-muted-foreground">
                  Annales commentées, exercices avancés, vidéos explicatives et plus encore.
                </p>
              </div>
              
              <Button 
                variant="premium" 
                className="shrink-0 baclib-button-glow"
              >
                {ButtonLabels.DECOUVRIR}
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </Link>
      </section>
    </div>
  )
}
