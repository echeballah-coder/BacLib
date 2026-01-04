'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  BookOpen, 
  FileText, 
  PenTool, 
  ClipboardList, 
  ScrollText, 
  Lightbulb,
  ChevronRight,
  ChevronDown,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Trophy,
  Star,
  Zap,
  CheckCircle2,
  Users,
  Clock,
  Target,
  Shield,
  Play,
  Quote,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  BrainCircuit,
  Library
} from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui-baclib'
import { ButtonLabels } from '@/lib/constants'

// Données des filières 3AS
const FILIERES = [
  { id: 'sciences-experimentales', label: 'Sciences Expérimentales', shortLabel: 'Sc. Exp.', icon: '🔬', color: 'bg-emerald-100 text-emerald-600' },
  { id: 'mathematiques', label: 'Mathématiques', shortLabel: 'Maths', icon: '📐', color: 'bg-blue-100 text-blue-600' },
  { id: 'sciences-techniques', label: 'Sciences Techniques', shortLabel: 'Sc. Tech.', icon: '⚙️', color: 'bg-orange-100 text-orange-600' },
  { id: 'gestion-economie', label: 'Gestion et Économie', shortLabel: 'Gest. Éco.', icon: '📊', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'lettres-philosophie', label: 'Lettres et Philosophie', shortLabel: 'Lettres', icon: '📚', color: 'bg-rose-100 text-rose-600' },
  { id: 'langues-etrangeres', label: 'Langues Étrangères', shortLabel: 'Langues', icon: '🌍', color: 'bg-amber-100 text-amber-600' },
]

// Matières par filière (Même données qu'avant)
const MATIERES_PAR_FILIERE = {
  'sciences-experimentales': [
    { id: 'mathematiques', label: 'Mathématiques' },
    { id: 'physique', label: 'Physique' },
    { id: 'sciences-naturelles', label: 'Sciences Naturelles' },
    { id: 'chimie', label: 'Chimie' },
    { id: 'francais', label: 'Français' },
    { id: 'anglais', label: 'Anglais' },
    { id: 'arabe', label: 'Arabe' },
    { id: 'philosophie', label: 'Philosophie' },
  ],
  'mathematiques': [
    { id: 'mathematiques', label: 'Mathématiques' },
    { id: 'physique', label: 'Physique' },
    { id: 'chimie', label: 'Chimie' },
    { id: 'francais', label: 'Français' },
    { id: 'anglais', label: 'Anglais' },
    { id: 'arabe', label: 'Arabe' },
    { id: 'philosophie', label: 'Philosophie' },
  ],
  'sciences-techniques': [
    { id: 'mathematiques', label: 'Mathématiques' },
    { id: 'physique', label: 'Physique' },
    { id: 'genie-electrique', label: 'Génie Électrique' },
    { id: 'genie-mecanique', label: 'Génie Mécanique' },
    { id: 'genie-civil', label: 'Génie Civil' },
    { id: 'francais', label: 'Français' },
    { id: 'anglais', label: 'Anglais' },
  ],
  'gestion-economie': [
    { id: 'economie', label: 'Économie' },
    { id: 'gestion', label: 'Gestion' },
    { id: 'comptabilite', label: 'Comptabilité' },
    { id: 'droit', label: 'Droit' },
    { id: 'mathematiques', label: 'Mathématiques' },
    { id: 'francais', label: 'Français' },
    { id: 'arabe', label: 'Arabe' },
  ],
  'lettres-philosophie': [
    { id: 'philosophie', label: 'Philosophie' },
    { id: 'arabe', label: 'Arabe' },
    { id: 'francais', label: 'Français' },
    { id: 'histoire-geo', label: 'Histoire-Géo' },
    { id: 'anglais', label: 'Anglais' },
  ],
  'langues-etrangeres': [
    { id: 'francais', label: 'Français' },
    { id: 'anglais', label: 'Anglais' },
    { id: 'espagnol', label: 'Espagnol' },
    { id: 'allemand', label: 'Allemand' },
    { id: 'arabe', label: 'Arabe' },
    { id: 'philosophie', label: 'Philosophie' },
  ],
}

// Catégories de contenu
const CATEGORIES = [
  { id: 'cours', label: 'Cours complets', icon: BookOpen, color: 'bg-blue-500' },
  { id: 'fiches', label: 'Fiches de révision', icon: FileText, color: 'bg-emerald-500' },
  { id: 'exercices', label: 'Exercices corrigés', icon: PenTool, color: 'bg-orange-500' },
  { id: 'examens', label: 'Examens blancs', icon: ClipboardList, color: 'bg-rose-500' },
  { id: 'annales', label: 'Annales Bac', icon: ScrollText, color: 'bg-violet-500' },
  { id: 'methodologie', label: 'Méthodologie', icon: Lightbulb, color: 'bg-amber-500' },
]

// Témoignages
const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    role: 'Élève en Sciences Exp.',
    avatar: 'S',
    rating: 5,
    text: 'Grâce à BacLib, j\'ai pu réviser efficacement mes annales. J\'ai eu 16/20 au Bac de maths !'
  },
  {
    name: 'Ahmed K.',
    role: 'Élève en Mathématiques',
    avatar: 'A',
    rating: 5,
    text: 'Les fiches de révision sont très bien faites. Claires, concises, parfaites pour les dernières révisions.'
  },
  {
    name: 'Lina B.',
    role: 'Élève en Lettres',
    avatar: 'L',
    rating: 5,
    text: 'La méthodologie de dissertation m\'a vraiment aidée. Je recommande à tous les élèves de terminale !'
  },
]

// FAQ
const FAQS = [
  {
    question: 'BacLib est-il vraiment gratuit ?',
    answer: 'Oui ! L\'accès à notre bibliothèque de base est entièrement gratuit. Vous pouvez consulter des cours, fiches et exercices sans créer de compte. Les Packs Premium offrent des contenus exclusifs supplémentaires.'
  },
  {
    question: 'Quelles filières sont disponibles ?',
    answer: 'BacLib couvre les 6 filières du Baccalauréat : Sciences Expérimentales, Mathématiques, Sciences Techniques, Gestion et Économie, Lettres et Philosophie, et Langues Étrangères.'
  },
  {
    question: 'Les annales sont-elles corrigées ?',
    answer: 'Oui, toutes nos annales sont accompagnées de corrigés détaillés, rédigés par des enseignants expérimentés. Les corrigés Premium incluent des explications vidéo.'
  },
  {
    question: 'Comment accéder aux contenus Premium ?',
    answer: 'Vous pouvez accéder aux contenus Premium en achetant un pack. Les packs sont disponibles par matière ou pour toute votre filière. Créez un compte gratuit pour commencer.'
  },
  {
    question: 'Puis-je télécharger les ressources ?',
    answer: 'Les utilisateurs Premium peuvent télécharger les PDF des cours, fiches et annales pour réviser hors ligne.'
  },
]

export default function HomePage() {
  const [selectedFiliere, setSelectedFiliere] = useState(null)
  const [selectedMatiere, setSelectedMatiere] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)

  const matieres = selectedFiliere ? MATIERES_PAR_FILIERE[selectedFiliere] || [] : []

  const handleFiliereSelect = (filiereId) => {
    setSelectedFiliere(filiereId)
    setSelectedMatiere(null)
    // Scroll to next step smoothly
    setTimeout(() => {
      document.getElementById('selection-matiere')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }

  const getCategoryLink = (categoryId) => {
    if (!selectedFiliere || !selectedMatiere) return '#'
    return `/${selectedFiliere}/${selectedMatiere}/${categoryId}`
  }

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-20 pb-24 sm:pt-32 sm:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] opacity-30 animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] opacity-30" />
        </div>

        <div className="baclib-container relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* New Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border shadow-sm text-sm font-medium text-muted-foreground mb-8 animate-fade-up">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Nouveau : Annales 2024 disponibles
            </div>
            
            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 animate-fade-up animation-delay-100 text-balance leading-[1.1]">
              Votre réussite au Bac commence <span className="baclib-gradient-text">ici.</span>
            </h1>
            
            {/* Subhead */}
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up animation-delay-200 text-balance font-light">
              La plateforme éducative tout-en-un pour les lycéens algériens. 
              <br className="hidden sm:block" />
              Cours, exercices et suivis personnalisés.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up animation-delay-300">
              <Button href="#bibliotheque" size="lg" className="h-12 px-8 text-base rounded-full baclib-button-glow shadow-lg shadow-primary/20">
                Commencer à réviser
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button href="/packs" variant="outline" size="lg" className="h-12 px-8 text-base rounded-full bg-background/50 backdrop-blur border-primary/20 hover:bg-background/80">
                Voir les offres Premium
              </Button>
            </div>

            {/* Trusted By */}
            <div className="mt-16 pt-8 border-t border-border/50 animate-fade-up animation-delay-400">
              <p className="text-sm font-medium text-muted-foreground mb-6">Recommandé par +15,000 élèves et enseignants</p>
              <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Logos placeholders purely CSS */}
                 <div className="h-8 flex items-center gap-2 font-bold text-lg"><GraduationCap /> École Supérieure</div>
                 <div className="h-8 flex items-center gap-2 font-bold text-lg"><Library /> Ministère Éduc.</div>
                 <div className="h-8 flex items-center gap-2 font-bold text-lg"><Shield /> Parents d'élèves</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES BENTO GRID ===== */}
      <section className="py-24 bg-surface">
        <div className="baclib-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Pourquoi choisir BacLib ?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Une approche pédagogique moderne conçue pour maximiser vos résultats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Large Card */}
            <div className="md:col-span-2 baclib-bento-card group">
              <div className="baclib-bento-card-bg" />
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Bibliothèque Complète</h3>
                  <p className="text-muted-foreground text-lg">
                    Accédez à plus de 2,500 ressources pédagogiques vérifiées par des inspecteurs. Cours détaillés, résumés et fiches pratiques.
                  </p>
                </div>
                {/* Visual decoration */}
                <div className="mt-4 flex gap-4 overflow-hidden opacity-50 group-hover:opacity-80 transition-opacity">
                   <div className="w-full h-32 bg-background rounded-t-xl border shadow-sm p-4 translate-y-4">
                      <div className="h-2 w-1/3 bg-muted rounded mb-2"/>
                      <div className="h-2 w-2/3 bg-muted rounded mb-2"/>
                      <div className="h-2 w-1/2 bg-muted rounded"/>
                   </div>
                   <div className="w-full h-32 bg-background rounded-t-xl border shadow-sm p-4 translate-y-8">
                      <div className="h-2 w-1/4 bg-primary/20 rounded mb-2"/>
                      <div className="h-2 w-3/4 bg-muted rounded"/>
                   </div>
                </div>
              </div>
            </div>

            {/* Tall Card */}
            <div className="md:row-span-2 baclib-bento-card group bg-gradient-to-br from-background to-violet-50/50">
              <div className="baclib-bento-card-bg" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600 mb-4">
                  <BrainCircuit className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Intelligence Pédagogique</h3>
                <p className="text-muted-foreground mb-8">
                  Notre algorithme vous suggère les meilleurs exercices selon votre progression et vos points faibles.
                </p>
                
                {/* Mock Chart */}
                <div className="flex-1 bg-white rounded-xl border p-4 shadow-sm flex items-end justify-between gap-2">
                   {[40, 65, 55, 80, 70, 95].map((h, i) => (
                     <div key={i} className="w-full bg-violet-100 rounded-t-md relative group-hover:bg-violet-200 transition-colors" style={{ height: `${h}%` }}>
                        <div className="absolute bottom-0 w-full bg-violet-500 rounded-t-md transition-all duration-1000" style={{ height: `${h * 0.4}%` }} />
                     </div>
                   ))}
                </div>
              </div>
            </div>

            {/* Small Card 1 */}
            <div className="baclib-bento-card group">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 mb-4">
                  <Trophy className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Gamification</h3>
                <p className="text-muted-foreground text-sm">
                  Gagnez des badges et suivez votre classement pour rester motivé tout au long de l'année.
                </p>
              </div>
            </div>

            {/* Small Card 2 */}
            <div className="baclib-bento-card group">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Gain de temps</h3>
                <p className="text-muted-foreground text-sm">
                  Des fiches de révision synthétiques pour aller à l'essentiel à l'approche des examens.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== RESOURCE SELECTOR ===== */}
      <section id="bibliotheque" className="py-24 relative">
        <div className="baclib-container">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">Bibliothèque Gratuite</Badge>
            <h2 className="text-4xl font-bold mb-6">Accédez à vos cours</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Sélectionnez votre parcours pour débloquer l'accès aux ressources.
            </p>
          </div>

          {/* Steps Visual */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
               <span className={`flex items-center gap-2 ${!selectedFiliere ? 'text-primary' : ''}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${!selectedFiliere ? 'border-primary bg-primary text-white' : 'border-primary/50 text-primary'}`}>1</div>
                 Filière
               </span>
               <div className="w-12 h-[1px] bg-border" />
               <span className={`flex items-center gap-2 ${selectedFiliere && !selectedMatiere ? 'text-primary' : ''}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${selectedFiliere && !selectedMatiere ? 'border-primary bg-primary text-white' : 'border-muted'}`}>2</div>
                 Matière
               </span>
               <div className="w-12 h-[1px] bg-border" />
               <span className={`flex items-center gap-2 ${selectedMatiere ? 'text-primary' : ''}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${selectedMatiere ? 'border-primary bg-primary text-white' : 'border-muted'}`}>3</div>
                 Ressources
               </span>
            </div>
          </div>

          {/* 1. Filières Grid */}
          {!selectedMatiere && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {FILIERES.map((filiere) => (
                <button
                  key={filiere.id}
                  onClick={() => handleFiliereSelect(filiere.id)}
                  className={`group relative p-6 rounded-2xl border text-center transition-all duration-300 ${
                    selectedFiliere === filiere.id
                      ? 'ring-2 ring-primary ring-offset-2 bg-primary/5 border-primary'
                      : 'bg-background hover:border-primary/50 hover:shadow-lg hover:-translate-y-1'
                  }`}
                >
                  <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center text-2xl mb-4 ${filiere.color} bg-opacity-20`}>
                    {filiere.icon}
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {filiere.label}
                  </h3>
                </button>
              ))}
            </div>
          )}

          {/* 2. Matières Selection */}
          {selectedFiliere && !selectedMatiere && (
            <div id="selection-matiere" className="mt-12 animate-in fade-in zoom-in-95 duration-300">
              <div className="text-center mb-8">
                <Button variant="ghost" size="sm" onClick={() => setSelectedFiliere(null)} className="mb-2">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Changer de filière
                </Button>
                <h3 className="text-2xl font-semibold">Choisissez la matière</h3>
              </div>
              
              <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                {matieres.map((matiere) => (
                  <button
                    key={matiere.id}
                    onClick={() => setSelectedMatiere(matiere.id)}
                    className="group flex items-center gap-3 pl-2 pr-5 py-2 rounded-full border bg-background hover:border-primary hover:shadow-md transition-all"
                  >
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <span className="font-medium">{matiere.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Resources Categories */}
          {selectedMatiere && (
             <div className="mt-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="text-center mb-8">
                  <Button variant="ghost" size="sm" onClick={() => setSelectedMatiere(null)} className="mb-2">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour aux matières
                  </Button>
                  <h3 className="text-2xl font-semibold">Qu'est-ce que vous cherchez ?</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {CATEGORIES.map((category) => {
                    const Icon = category.icon
                    return (
                      <Link
                        key={category.id}
                        href={getCategoryLink(category.id)}
                        className="group"
                      >
                        <div className="h-full p-6 rounded-2xl border bg-background hover:border-primary/30 hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center justify-center gap-4">
                          <div className={`w-16 h-16 rounded-2xl ${category.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                            <Icon className="h-8 w-8" />
                          </div>
                          <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {category.label}
                          </span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
             </div>
          )}
        </div>
      </section>

      {/* ===== SOCIAL PROOF / TESTIMONIALS ===== */}
      <section className="py-24 bg-muted/30 border-y border-border/50">
         <div className="baclib-container">
            <h2 className="text-3xl font-bold text-center mb-12">La communauté BacLib</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <Card key={i} className="p-8 relative">
                   <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
                   <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center text-white font-bold text-lg">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-sm text-muted-foreground">{t.role}</div>
                      </div>
                   </div>
                   <div className="flex text-amber-400 mb-4">
                     {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                   </div>
                   <p className="text-muted-foreground leading-relaxed">
                     "{t.text}"
                   </p>
                </Card>
              ))}
            </div>
         </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-bottom-right" />
        <div className="baclib-container relative text-center">
           <h2 className="text-4xl sm:text-5xl font-bold mb-6">Prêt à exceller ?</h2>
           <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
             Rejoignez la plateforme dès aujourd'hui et transformez votre façon de réviser. C'est gratuit pour commencer.
           </p>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button href="/register" size="lg" className="rounded-full h-14 px-10 text-lg baclib-button-glow">
                Créer un compte gratuit
              </Button>
           </div>
           <p className="mt-6 text-sm text-muted-foreground">Aucune carte bancaire requise pour l'inscription.</p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
        <div className="baclib-container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
               <Link href="/" className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-bold text-white">BacLib</span>
               </Link>
               <p className="max-w-xs leading-relaxed">
                 La référence du soutien scolaire en ligne pour les lycéens en Algérie.
               </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Plateforme</h4>
              <ul className="space-y-4">
                <li><Link href="/" className="hover:text-primary transition-colors">Accueil</Link></li>
                <li><Link href="/packs" className="hover:text-primary transition-colors">Packs Premium</Link></li>
                <li><Link href="/courses" className="hover:text-primary transition-colors">Cours en direct</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Support</h4>
              <ul className="space-y-4">
                <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Mentions légales</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
             <p>© 2026 BacLib Inc. Tous droits réservés.</p>
             <div className="flex gap-6">
               <Link href="#" className="hover:text-white">Confidentialité</Link>
               <Link href="#" className="hover:text-white">CGU</Link>
             </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
