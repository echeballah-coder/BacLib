'use client'

import { useState } from 'react'
import { 
  Search, 
  Calendar, 
  MapPin, 
  Monitor, 
  Users, 
  UserCheck, 
  Clock,
  Filter,
  X,
  ChevronDown
} from 'lucide-react'
import { Button, Badge, Card, EmptyState } from '@/components/ui-baclib'
import PaymentDrawer from '@/components/ui-baclib/PaymentDrawer'

// MOCK DATA (STRICT)
const COURSES = [
  {
    id: 1,
    title: 'Stage intensif de trigonométrie',
    prof: 'Dr. A. Benamar – Agrégé, 5 ans d’expérience, prof vérifié',
    format: 'En ligne',
    date: '12 - 14 Juin',
    places: 5,
    price: 3500,
    priceFormatted: '3 500 DZD',
    subject: 'Mathématiques',
    filiere: 'Scientifique'
  },
  {
    id: 2,
    title: 'Mécanique de Newton : Cours + Exos',
    prof: 'M. K. Saidi – Enseignant Lycée d\'Excellence',
    format: 'Présentiel',
    date: '18 - 19 Juin',
    places: 12,
    price: 4000,
    priceFormatted: '4 000 DZD',
    subject: 'Physique',
    filiere: 'Scientifique'
  },
  {
    id: 3,
    title: 'Philosophie : La Liberté et l\'État',
    prof: 'Mme S. Idrissi – Inspectrice retraitée',
    format: 'En ligne',
    date: '25 Juin',
    places: 20,
    price: 1500,
    priceFormatted: '1 500 DZD',
    subject: 'Philosophie',
    filiere: 'Lettres & Philo'
  },
  {
    id: 4,
    title: 'Génétique et Hérédité',
    prof: 'Dr. R. Amrani – Docteur en Biologie',
    format: 'Présentiel',
    date: '22 - 24 Juin',
    places: 8,
    price: 5000,
    priceFormatted: '5 000 DZD',
    subject: 'Sciences',
    filiere: 'Scientifique'
  },
  {
    id: 5,
    title: 'Révision finale : Fonctions exponentielles',
    prof: 'Dr. A. Benamar – Agrégé, 5 ans d’expérience, prof vérifié',
    format: 'En ligne',
    date: '28 Juin',
    places: 0, // Complet
    price: 2000,
    priceFormatted: '2 000 DZD',
    subject: 'Mathématiques',
    filiere: 'Mathélém'
  }
]

const FILTERS = {
  matieres: ['Mathématiques', 'Physique', 'Sciences', 'Philosophie', 'Langues'],
  filieres: ['Scientifique', 'Mathélém', 'Lettres & Philo', 'Gestion'],
  formats: ['En ligne', 'Présentiel'],
  dates: ['Juin', 'Juillet']
}

export default function CoursesPage() {
  // State
  const [activeFilters, setActiveFilters] = useState({
    matiere: '',
    filiere: '',
    format: '',
    date: ''
  })
  
  // Mobile filter drawer state could be added here
  
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)

  // Filtering Logic
  const filteredCourses = COURSES.filter(course => {
    if (activeFilters.matiere && course.subject !== activeFilters.matiere) return false
    if (activeFilters.filiere && course.filiere !== activeFilters.filiere) return false
    if (activeFilters.format && course.format !== activeFilters.format) return false
    // Date filter is simplified for mock
    return true
  })

  const handleFilterChange = (key, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: prev[key] === value ? '' : value
    }))
  }

  const resetFilters = () => {
    setActiveFilters({
      matiere: '',
      filiere: '',
      format: '',
      date: ''
    })
  }

  const handleBuy = (course) => {
    if (course.places === 0) return // Should be disabled anyway
    setSelectedCourse(course)
    setIsPaymentOpen(true)
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      
      {/* Header */}
      <section className="bg-background border-b pt-24 pb-12">
        <div className="baclib-container">
          <h1 className="text-3xl font-bold mb-4">Cours de soutien</h1>
          <p className="text-muted-foreground max-w-2xl">
            Des cours intensifs et des stages de révision avec les meilleurs professeurs pour exceller dans vos matières principales.
          </p>
        </div>
      </section>

      <div className="baclib-container py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div className="bg-background rounded-xl border p-5 shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filtres
              </h2>
              {(activeFilters.matiere || activeFilters.filiere || activeFilters.format) && (
                <button 
                  onClick={resetFilters}
                  className="text-xs text-primary hover:underline"
                >
                  Réinitialiser
                </button>
              )}
            </div>

            <div className="space-y-6">
              {/* Matière */}
              <FilterGroup 
                label="Matière" 
                options={FILTERS.matieres} 
                value={activeFilters.matiere} 
                onChange={(v) => handleFilterChange('matiere', v)} 
              />
              
              {/* Filière */}
              <FilterGroup 
                label="Filière" 
                options={FILTERS.filieres} 
                value={activeFilters.filiere} 
                onChange={(v) => handleFilterChange('filiere', v)} 
              />

              {/* Format */}
              <FilterGroup 
                label="Format" 
                options={FILTERS.formats} 
                value={activeFilters.format} 
                onChange={(v) => handleFilterChange('format', v)} 
              />
              
              {/* Dates */}
               <FilterGroup 
                label="Dates" 
                options={FILTERS.dates} 
                value={activeFilters.date} 
                onChange={(v) => handleFilterChange('date', v)} 
              />
            </div>

            <Button 
              className="w-full mt-6"
              onClick={() => {}} // Just visual confirmation
            >
              FILTRER
            </Button>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          {filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredCourses.map((course) => (
                <div 
                  key={course.id}
                  className="group flex flex-col bg-background rounded-xl border transition-all hover:shadow-md hover:border-primary/20"
                >
                  {/* Card Header */}
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {course.subject}
                        </Badge>
                        <Badge variant="outline" className="text-xs bg-muted/50">
                          {course.filiere}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted/30 px-2 py-1 rounded-md">
                        {course.format === 'En ligne' ? (
                          <Monitor className="h-3 w-3" />
                        ) : (
                          <MapPin className="h-3 w-3" />
                        )}
                        {course.format}
                      </div>
                    </div>

                    <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>

                    <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
                      <UserCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                      <span>{course.prof}</span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {course.date}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        <span className={course.places < 5 ? 'text-amber-600 font-medium' : ''}>
                          {course.places === 0 ? 'Complet' : `${course.places} places restantes`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-4 border-t bg-muted/10 flex items-center justify-between">
                    <div>
                      <span className="block text-lg font-bold text-primary">
                        {course.priceFormatted}
                      </span>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => handleBuy(course)}
                      disabled={course.places === 0}
                      className={course.places === 0 ? 'opacity-50' : 'baclib-button-glow'}
                    >
                      {course.places === 0 ? 'Complet' : 'Réserver'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center p-8 bg-background rounded-xl border border-dashed">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Aucun cours trouvé.</h3>
              <p className="text-muted-foreground text-sm mt-1 max-w-xs mx-auto">
                Essayez de modifier vos filtres pour voir plus de résultats.
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-4"
                onClick={resetFilters}
              >
                Effacer les filtres
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Payment Drawer */}
      <PaymentDrawer 
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        item={selectedCourse}
        type="course"
      />
    </div>
  )
}

// Simple Filter Group Component
function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <div className="space-y-1">
        {options.map((option) => (
          <label 
            key={option} 
            className="flex items-center gap-2 text-sm p-1.5 rounded-md hover:bg-muted/50 cursor-pointer transition-colors"
          >
            <input 
              type="checkbox" // Behavior is radio-like per implementation but UI looks like checkbox
              className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span className={value === option ? 'text-foreground font-medium' : 'text-muted-foreground'}>
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
