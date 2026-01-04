'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, ArrowLeft, Download, Heart } from 'lucide-react'
import PageTitle from '@/components/navigation/PageTitle'
import { Button, Card, Badge, PDFViewer } from '@/components/ui-baclib'
import { ButtonLabels, CATEGORY_LABELS, formatSlug } from '@/lib/constants'

export default function ResourcePage({ params }) {
  const { filiereSlug, matiereSlug, categorySlug, resourceSlug } = params
  const [isFavorite, setIsFavorite] = useState(false)
  const [showPDF, setShowPDF] = useState(false)

  const categoryLabel = CATEGORY_LABELS[categorySlug] || formatSlug(categorySlug)
  const isAnnales = categorySlug === 'annales'

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <div className="baclib-page">
      <div className="baclib-container">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center flex-wrap gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Accueil
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link 
            href={`/${filiereSlug}/${matiereSlug}`} 
            className="hover:text-foreground transition-colors"
          >
            {formatSlug(matiereSlug)}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link 
            href={`/${filiereSlug}/${matiereSlug}/${categorySlug}`} 
            className="hover:text-foreground transition-colors"
          >
            {categoryLabel}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground font-medium">{formatSlug(resourceSlug)}</span>
        </nav>

        {/* Bouton retour */}
        <Link 
          href={`/${filiereSlug}/${matiereSlug}/${categorySlug}`}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {isAnnales ? ButtonLabels.RETOUR_ANNALES : `Retour aux ${categoryLabel.toLowerCase()}`}
        </Link>

        {/* Header de la ressource */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge.Gratuit />
              {isAnnales && <Badge variant="info">Bac 2024</Badge>}
            </div>
            <PageTitle
              title={isAnnales ? 'Annale' : formatSlug(resourceSlug)}
              subtitle={`${formatSlug(matiereSlug)} - ${categoryLabel}`}
            />
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant={isFavorite ? 'primary' : 'secondary'}
              size="sm"
              onClick={toggleFavorite}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? ButtonLabels.RETIRER_FAVORIS : ButtonLabels.AJOUTER_FAVORIS}
            </Button>
          </div>
        </div>

        {/* Contenu principal */}
        {!showPDF ? (
          <Card className="mb-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-6">
                {isAnnales 
                  ? "Sujet et corrigé de l'examen du Baccalauréat"
                  : 'Contenu de la ressource pédagogique'
                }
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button onClick={() => setShowPDF(true)}>
                  {isAnnales ? ButtonLabels.VOIR_SUJET_CORRIGE : ButtonLabels.VOIR}
                </Button>
                <Button variant="secondary">
                  <Download className="h-4 w-4" />
                  {ButtonLabels.TELECHARGER}
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" onClick={() => setShowPDF(false)}>
                <ArrowLeft className="h-4 w-4" />
                Fermer le document
              </Button>
              <Button variant="secondary" size="sm">
                <Download className="h-4 w-4" />
                {ButtonLabels.TELECHARGER}
              </Button>
            </div>
            <PDFViewer
              src="https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf"
              title={isAnnales ? 'Sujet et Corrigé Bac' : formatSlug(resourceSlug)}
            />
          </div>
        )}

        {/* Ressources similaires */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Autres {categoryLabel.toLowerCase()}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Link 
                key={i}
                href={`/${filiereSlug}/${matiereSlug}/${categorySlug}/ressource-${i}`}
                className="group"
              >
                <Card variant="interactive">
                  <div className="flex items-center justify-between">
                    <span className="font-medium group-hover:text-primary transition-colors">
                      Ressource {i}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Link href={`/${filiereSlug}/${matiereSlug}/${categorySlug}`}>
              <Button variant="ghost">
                {ButtonLabels.VOIR} tous les {categoryLabel.toLowerCase()}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
