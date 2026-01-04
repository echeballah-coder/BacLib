import PageTitle from '@/components/navigation/PageTitle'
import Link from 'next/link'
import { ChevronRight, ArrowLeft, FileText, Lock } from 'lucide-react'
import { Card, Badge } from '@/components/ui-baclib'
import { ButtonLabels, CATEGORY_LABELS, formatSlug } from '@/lib/constants'

// Exemple de ressources (en production, viendrait de la BDD)
const MOCK_RESOURCES = [
  { id: '1', title: 'Introduction et concepts fondamentaux', type: 'gratuit' },
  { id: '2', title: 'Chapitre 1 - Notions de base', type: 'gratuit' },
  { id: '3', title: 'Chapitre 2 - Applications', type: 'gratuit' },
  { id: '4', title: 'Chapitre 3 - Exercices avancés', type: 'premium' },
  { id: '5', title: 'Chapitre 4 - Cas pratiques', type: 'premium' },
]

export default function CategoryPage({ params }) {
  const { filiereSlug, matiereSlug, categorySlug } = params
  const categoryLabel = CATEGORY_LABELS[categorySlug] || formatSlug(categorySlug)
  const isAnnales = categorySlug === 'annales'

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
          <span className="text-foreground font-medium">{categoryLabel}</span>
        </nav>

        {/* Bouton retour */}
        <Link 
          href={`/${filiereSlug}/${matiereSlug}`}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {isAnnales ? ButtonLabels.RETOUR_ANNALES : ButtonLabels.AUTRES_MATIERES}
        </Link>

        <PageTitle
          title={categoryLabel}
          subtitle={`${formatSlug(matiereSlug)} - ${formatSlug(filiereSlug)}`}
        />

        {/* Liste des ressources */}
        <div className="space-y-3">
          {MOCK_RESOURCES.map((resource) => (
            <Link
              key={resource.id}
              href={`/${filiereSlug}/${matiereSlug}/${categorySlug}/${resource.id}`}
              className="group block"
            >
              <Card variant="interactive">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    {resource.type === 'premium' ? (
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <FileText className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {resource.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {resource.type === 'premium' ? (
                      <Badge.Premium />
                    ) : (
                      <Badge.Gratuit />
                    )}
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bouton voir plus / lien vers packs si premium */}
        <div className="mt-6 flex justify-center">
          <Link 
            href="/packs"
            className="inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors px-4 py-2 text-sm bg-secondary text-secondary-foreground hover:bg-secondary/80"
          >
            {ButtonLabels.EN_SAVOIR_PLUS}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
