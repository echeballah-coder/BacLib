'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ScrollText, 
  ChevronRight, 
  ArrowLeft, 
  Calendar,
  FileText,
  Download,
  Filter,
  GraduationCap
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

// Données mock des annales (groupées par année)
const generateAnnales = (matiereSlug, filiereSlug) => {
  const matiereLabel = formatSlug(matiereSlug)
  const filiereShort = FILIERES_SHORT[filiereSlug] || 'Sér. Sci Exp'
  
  const years = [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012]
  
  return years.map(year => ({
    year,
    annales: [
      {
        id: `bac-${year}-session-normale`,
        slug: `bac-${year}-session-normale`,
        title: `Bac ${year} – ${filiereShort} – ${matiereLabel}`,
        session: 'Session normale',
        year,
        hasCorrige: true,
        type: 'gratuit'
      },
      {
        id: `bac-${year}-session-rattrapage`,
        slug: `bac-${year}-session-rattrapage`,
        title: `Bac ${year} – ${filiereShort} – ${matiereLabel} (Rattrapage)`,
        session: 'Session rattrapage',
        year,
        hasCorrige: year >= 2015,
        type: 'gratuit'
      }
    ]
  }))
}

export default function AnnalesListPage({ params }) {
  const { filiereSlug, matiereSlug } = params
  const router = useRouter()
  const [selectedYear, setSelectedYear] = useState(null)
  
  const filiereLabel = FILIERES_LABELS[filiereSlug] || formatSlug(filiereSlug)
  const matiereLabel = formatSlug(matiereSlug)
  
  const annalesData = generateAnnales(matiereSlug, filiereSlug)
  const years = annalesData.map(a => a.year)
  
  // Filtrer par année si sélectionnée
  const filteredAnnales = selectedYear 
    ? annalesData.filter(a => a.year === selectedYear)
    : annalesData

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
            <span className="text-foreground font-medium">Annales Bac</span>
          </nav>

          {/* Navigation buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {ButtonLabels.RETOUR_ANNALES}
            </button>
            <Link
              href={`/${filiereSlug}/${matiereSlug}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <GraduationCap className="h-4 w-4" />
              {ButtonLabels.AUTRES_MATIERES}
            </Link>
          </div>

          {/* Title */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-violet-500 flex items-center justify-center">
                <ScrollText className="h-7 w-7 text-white" />
              </div>
              <div>
                <Badge variant="primary" className="mb-1">{filiereLabel}</Badge>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  Annales {matiereLabel} 2012–2024
                </h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground">
              Tous les sujets et corrigés du Baccalauréat en {matiereLabel.toLowerCase()}, classés par année.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="baclib-container py-6 border-b">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Filtrer par année</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedYear(null)}
              className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
                selectedYear === null
                  ? 'bg-violet-500 text-white'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Toutes
            </button>
            {years.slice(0, 8).map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
                  selectedYear === year
                    ? 'bg-violet-500 text-white'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Annales List */}
      <section className="baclib-container py-8 sm:py-12 flex-1">
        <div className="space-y-8">
          {filteredAnnales.map(yearGroup => (
            <div key={yearGroup.year}>
              {/* Year Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Bac {yearGroup.year}</h2>
                  <p className="text-sm text-muted-foreground">{yearGroup.annales.length} sujets disponibles</p>
                </div>
              </div>

              {/* Annales Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {yearGroup.annales.map(annale => (
                  <Link
                    key={annale.id}
                    href={`/${filiereSlug}/${matiereSlug}/annales/${annale.slug}`}
                    className="group"
                  >
                    <div className="baclib-card p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border-2 border-transparent hover:border-violet-200 h-full">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center shrink-0 group-hover:bg-violet-100 transition-colors">
                          <FileText className="h-6 w-6 text-violet-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground mb-1 group-hover:text-violet-600 transition-colors">
                            {annale.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {annale.session}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge.Gratuit />
                            {annale.hasCorrige && (
                              <Badge variant="success" size="sm">Corrigé inclus</Badge>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-violet-600 group-hover:translate-x-1 transition-all shrink-0" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-8">
        <div className="baclib-container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: '26', label: 'Sujets disponibles' },
              { value: '24', label: 'Corrigés inclus' },
              { value: '13', label: 'Années couvertes' },
              { value: '100%', label: 'Gratuit' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-violet-600">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}