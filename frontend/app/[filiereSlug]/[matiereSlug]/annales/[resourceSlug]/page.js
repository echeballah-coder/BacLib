'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ScrollText, 
  ChevronRight, 
  ArrowLeft, 
  Download,
  Eye,
  Heart,
  Share2,
  Calendar,
  FileText,
  CheckCircle2,
  GraduationCap,
  X,
  Maximize2,
  Minimize2,
  RefreshCw,
  Loader2
} from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui-baclib'
import { ButtonLabels, formatSlug } from '@/lib/constants'

// Mapping filières
const FILIERES_LABELS = {
  'sciences-experimentales': 'Sciences Expérimentales',
  'mathematiques': 'Mathématiques',
  'sciences-techniques': 'Sciences Techniques',
  'gestion-economie': 'Gestion et Économie',
  'lettres-philosophie': 'Lettres et Philosophie',
  'langues-etrangeres': 'Langues Étrangères',
}

const FILIERES_SHORT = {
  'sciences-experimentales': 'Sér. Sci Exp',
  'mathematiques': 'Sér. Maths',
  'sciences-techniques': 'Sér. Sci Tech',
  'gestion-economie': 'Sér. Gest Éco',
  'lettres-philosophie': 'Sér. Lettres',
  'langues-etrangeres': 'Sér. Langues',
}

// Fallback message exact
const PDF_FALLBACK_MESSAGE = 'Votre document ne se charge pas ? Cliquez pour réessayer…'

export default function AnnaleFichePage({ params }) {
  const { filiereSlug, matiereSlug, resourceSlug } = params
  const router = useRouter()
  
  const [showPdfViewer, setShowPdfViewer] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [pdfLoading, setPdfLoading] = useState(true)
  const [pdfError, setPdfError] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  
  const filiereLabel = FILIERES_LABELS[filiereSlug] || formatSlug(filiereSlug)
  const filiereShort = FILIERES_SHORT[filiereSlug] || 'Sér. Sci Exp'
  const matiereLabel = formatSlug(matiereSlug)
  
  // Extraire l'année du slug
  const yearMatch = resourceSlug.match(/\d{4}/)
  const year = yearMatch ? yearMatch[0] : '2024'
  const isRattrapage = resourceSlug.includes('rattrapage')
  
  // Titre de l'annale (EXACT)
  const annaleTitle = `Bac ${year} – ${filiereShort} – ${matiereLabel}${isRattrapage ? ' (Rattrapage)' : ''}`

  const handleRetry = () => {
    setPdfLoading(true)
    setPdfError(false)
    setRetryCount(c => c + 1)
  }

  const handlePdfLoad = () => {
    setPdfLoading(false)
    setPdfError(false)
  }

  const handlePdfError = () => {
    setPdfLoading(false)
    setPdfError(true)
  }

  // Viewer PDF Plein écran
  if (showPdfViewer) {
    return (
      <div className={`fixed inset-0 z-50 bg-background flex flex-col ${isFullscreen ? '' : 'sm:p-4'}`}>
        {/* Header du viewer */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b bg-background shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setShowPdfViewer(false)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-semibold text-foreground truncate">{annaleTitle}</h1>
              <p className="text-sm text-muted-foreground">Sujet et Corrigé</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="secondary" 
              size="sm"
              onClick={() => window.open('https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf', '_blank')}
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{ButtonLabels.TELECHARGER}</span>
            </Button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:flex"
            >
              {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setShowPdfViewer(false)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 relative bg-muted">
          {/* Loading */}
          {pdfLoading && !pdfError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background z-10">
              <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground">Chargement en cours…</p>
            </div>
          )}

          {/* Error / Fallback */}
          {pdfError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background z-10 p-4">
              <div className="text-center max-w-md">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-6">
                  {PDF_FALLBACK_MESSAGE}
                </p>
                <Button onClick={handleRetry} variant="secondary">
                  <RefreshCw className="h-4 w-4" />
                  Réessayer
                </Button>
              </div>
            </div>
          )}

          {/* PDF iframe */}
          <iframe
            key={retryCount}
            src="https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf"
            className="w-full h-full"
            onLoad={handlePdfLoad}
            onError={handlePdfError}
            title={annaleTitle}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-violet-500/5 via-background to-background pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="absolute inset-0 baclib-dot-pattern opacity-30" />
        
        <div className="baclib-container relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">
              Accueil
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href={`/${filiereSlug}/${matiereSlug}`} className="hover:text-foreground transition-colors">
              {matiereLabel}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href={`/${filiereSlug}/${matiereSlug}/annales`} className="hover:text-foreground transition-colors">
              Annales Bac
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">Bac {year}</span>
          </nav>

          {/* Navigation buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <Link
              href={`/${filiereSlug}/${matiereSlug}/annales`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {ButtonLabels.RETOUR_ANNALES}
            </Link>
            <Link
              href={`/${filiereSlug}/${matiereSlug}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <GraduationCap className="h-4 w-4" />
              {ButtonLabels.AUTRES_MATIERES}
            </Link>
          </div>

          {/* Title & Actions */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-violet-500 flex items-center justify-center">
                  <ScrollText className="h-7 w-7 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge.Gratuit />
                    <Badge variant="info">{isRattrapage ? 'Session rattrapage' : 'Session normale'}</Badge>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                    {annaleTitle}
                  </h1>
                </div>
              </div>
              <p className="text-lg text-muted-foreground">
                Sujet officiel du Baccalauréat {year} avec corrigé détaillé.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <Button
                variant={isFavorite ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">
                  {isFavorite ? ButtonLabels.RETIRER_FAVORIS : ButtonLabels.AJOUTER_FAVORIS}
                </span>
              </Button>
              <Button variant="secondary" size="sm">
                <Share2 className="h-4 w-4" />
                <span className="hidden sm:inline">Partager</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="baclib-container py-8 sm:py-12 flex-1">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Card - Sujet et Corrigé */}
          <div className="lg:col-span-2">
            <div className="baclib-card p-6 sm:p-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-violet-50 flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-10 w-10 text-violet-600" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Sujet et Corrigé du Bac {year}
                </h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Consultez le sujet officiel et son corrigé détaillé pour vous entraîner dans les meilleures conditions.
                </p>

                {/* Main CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto baclib-button-glow"
                    onClick={() => setShowPdfViewer(true)}
                  >
                    <Eye className="h-5 w-5" />
                    {ButtonLabels.VOIR_SUJET_CORRIGE}
                  </Button>
                  <Button 
                    variant="secondary" 
                    size="lg" 
                    className="w-full sm:w-auto"
                    onClick={() => window.open('https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf', '_blank')}
                  >
                    <Download className="h-5 w-5" />
                    {ButtonLabels.TELECHARGER}
                  </Button>
                </div>
              </div>
            </div>

            {/* Contenu inclus */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Contenu inclus</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: 'Sujet officiel', desc: 'Énoncé complet de l\'examen', icon: FileText },
                  { title: 'Corrigé détaillé', desc: 'Solutions pas à pas', icon: CheckCircle2 },
                  { title: 'Barème de notation', desc: 'Points par question', icon: Calendar },
                  { title: 'Conseils méthodo', desc: 'Astuces pour réussir', icon: GraduationCap },
                ].map((item, i) => (
                  <div key={i} className="baclib-card p-4 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-violet-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info Card */}
            <div className="baclib-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Informations</h3>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Année</dt>
                  <dd className="font-medium text-foreground">{year}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Session</dt>
                  <dd className="font-medium text-foreground">{isRattrapage ? 'Rattrapage' : 'Normale'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Matière</dt>
                  <dd className="font-medium text-foreground">{matiereLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Filière</dt>
                  <dd className="font-medium text-foreground text-right">{filiereLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Corrigé</dt>
                  <dd className="font-medium text-emerald-600">Inclus</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Accès</dt>
                  <dd><Badge.Gratuit /></dd>
                </div>
              </dl>
            </div>

            {/* Autres annales */}
            <div className="baclib-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Autres annales {matiereLabel}</h3>
              <div className="space-y-3">
                {[2024, 2023, 2022, 2021].filter(y => y !== parseInt(year)).slice(0, 3).map(y => (
                  <Link
                    key={y}
                    href={`/${filiereSlug}/${matiereSlug}/annales/bac-${y}-session-normale`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors group"
                  >
                    <span className="text-sm font-medium text-foreground">Bac {y}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
              <Link
                href={`/${filiereSlug}/${matiereSlug}/annales`}
                className="mt-4 block"
              >
                <Button variant="ghost" size="sm" className="w-full">
                  Voir toutes les annales
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}