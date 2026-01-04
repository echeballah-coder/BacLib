'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  Calendar,
  FileText,
  BookOpen,
  PenTool,
  Shield,
  Star,
  X,
  Zap,
  Award,
  Target,
  ArrowRight,
  Info
} from 'lucide-react'
import { Card, Badge, Button, Drawer } from '@/components/ui-baclib'
import PaymentDrawer from '@/components/ui-baclib/PaymentDrawer'
import { ButtonLabels } from '@/lib/constants'

// 3 Packs (STRICT)
const PACKS = [
  {
    id: 'pack-global',
    name: 'Pack Global',
    duration: '12 semaines',
    durationWeeks: 12,
    price: 4900,
    priceFormatted: '4 900 DA',
    description: 'Programme complet pour une préparation sereine et approfondie du Baccalauréat.',
    highlight: 'Le plus complet',
    color: 'violet',
    icon: Award,
    features: [
      'Planning de révision hebdomadaire (PDF)',
      '8 fiches de révision',
      '10 exercices corrigés',
      'Accès à toutes les annales corrigées',
      'Examens blancs avec corrections',
      'Conseils méthodologiques personnalisés',
    ],
    popular: true,
  },
  {
    id: 'pack-intensif',
    name: 'Pack Intensif',
    duration: '6 semaines',
    durationWeeks: 6,
    price: 2900,
    priceFormatted: '2 900 DA',
    description: 'Préparation intensive pour réviser efficacement les points essentiels.',
    highlight: 'Recommandé',
    color: 'blue',
    icon: Zap,
    features: [
      'Planning de révision hebdomadaire (PDF)',
      '8 fiches de révision',
      '10 exercices corrigés',
      'Annales des 5 dernières années',
      '2 examens blancs',
    ],
    popular: false,
  },
  {
    id: 'derniere-ligne',
    name: 'Dernière Ligne',
    duration: '3 semaines',
    durationWeeks: 3,
    price: 1500,
    priceFormatted: '1 500 DA',
    description: 'Sprint final pour réviser l\'essentiel avant le jour J.',
    highlight: 'Sprint final',
    color: 'orange',
    icon: Target,
    features: [
      'Planning de révision hebdomadaire (PDF)',
      '8 fiches de révision',
      '10 exercices corrigés',
      'Annales de l\'année précédente',
    ],
    popular: false,
  },
]

// Date de fin d'accès (EXACT)
const ACCESS_END_DATE = '31/07/2026'

// Phrase filigrane (EXACTE)
const WATERMARK_MESSAGE = 'Les ressources du pack seront filigranées au nom de l\'élève pour prévenir le partage.'

export default function PacksPage() {
  const [selectedPack, setSelectedPack] = useState(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)

  const openPackDetails = (pack) => {
    setSelectedPack(pack)
    setIsDrawerOpen(true)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
    // Don't clear selectedPack immediately so animations look smooth, 
    // but here we just keep it simple. If we clear it, drawer content might disappear while closing.
    // For now, keep it.
  }

  const handleBuyPack = () => {
    setIsDrawerOpen(false)
    // Add a small delay to allow drawer to close before opening payment
    // or just open immediately.
    setTimeout(() => {
      setIsPaymentOpen(true)
    }, 150)
  }

  const closePayment = () => {
    setIsPaymentOpen(false)
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 via-violet-500/5 to-background pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 baclib-dot-pattern opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/10 to-violet-500/10 rounded-full blur-3xl opacity-50" />
        
        <div className="baclib-container relative">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-violet-500/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>Packs Premium</span>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
              Boostez vos révisions avec nos
              <span className="baclib-gradient-text"> Packs Premium</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Des programmes de révision complets avec planning, fiches, exercices et annales pour réussir votre Bac.
            </p>
            
            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span>Accès immédiat</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-emerald-500" />
                <span>Paiement sécurisé</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-emerald-500" />
                <span>+5,000 élèves satisfaits</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packs Grid */}
      <section className="baclib-container py-12 sm:py-16 -mt-8">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {PACKS.map((pack, index) => {
            const Icon = pack.icon
            const colorClasses = {
              violet: {
                bg: 'bg-violet-500',
                bgLight: 'bg-violet-50',
                text: 'text-violet-600',
                border: 'border-violet-200 hover:border-violet-300',
                gradient: 'from-violet-500 to-purple-600',
              },
              blue: {
                bg: 'bg-blue-500',
                bgLight: 'bg-blue-50',
                text: 'text-blue-600',
                border: 'border-blue-200 hover:border-blue-300',
                gradient: 'from-blue-500 to-cyan-500',
              },
              orange: {
                bg: 'bg-orange-500',
                bgLight: 'bg-orange-50',
                text: 'text-orange-600',
                border: 'border-orange-200 hover:border-orange-300',
                gradient: 'from-orange-500 to-amber-500',
              },
            }[pack.color]

            return (
              <div
                key={pack.id}
                className={`relative baclib-card p-6 sm:p-8 border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  pack.popular 
                    ? 'border-violet-300 shadow-lg shadow-violet-100' 
                    : colorClasses.border
                }`}
              >
                {/* Popular badge */}
                {pack.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="premium" className="shadow-lg">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      {pack.highlight}
                    </Badge>
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorClasses.gradient} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-1">{pack.name}</h2>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{pack.duration}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-foreground mb-1">
                    {pack.priceFormatted}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Paiement unique
                  </p>
                </div>

                {/* Description */}
                <p className="text-center text-muted-foreground mb-6">
                  {pack.description}
                </p>

                {/* Features preview */}
                <div className="space-y-3 mb-8">
                  {pack.features.slice(0, 4).map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`h-5 w-5 shrink-0 mt-0.5 ${colorClasses.text}`} />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                  {pack.features.length > 4 && (
                    <p className="text-sm text-muted-foreground pl-8">
                      +{pack.features.length - 4} autres avantages
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Button
                  variant={pack.popular ? 'premium' : 'secondary'}
                  className="w-full"
                  onClick={() => openPackDetails(pack)}
                >
                  {ButtonLabels.EN_SAVOIR_PLUS}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-muted/30 py-12 sm:py-16">
        <div className="baclib-container">
          <div className="max-w-3xl mx-auto">
            {/* Access info */}
            <div className="baclib-card p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Durée d'accès</h3>
                  <p className="text-muted-foreground">
                    Accès valable jusqu'au <strong className="text-foreground">{ACCESS_END_DATE}</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Watermark info */}
            <div className="baclib-card p-6 border-amber-200 bg-amber-50/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                  <Info className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Protection des contenus</h3>
                  <p className="text-amber-800">
                    {WATERMARK_MESSAGE}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="baclib-container py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8">
          Questions fréquentes
        </h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            {
              q: 'Quelle est la différence entre les packs ?',
              a: 'Les packs diffèrent par leur durée et le volume de contenus. Le Pack Global (12 semaines) est le plus complet, le Pack Intensif (6 semaines) couvre l\'essentiel, et Dernière Ligne (3 semaines) est idéal pour un sprint final.'
            },
            {
              q: 'Comment accéder aux contenus après achat ?',
              a: 'Après paiement, vous recevez un accès immédiat à tous les contenus du pack via votre espace élève. Les PDF sont téléchargeables instantanément.'
            },
            {
              q: 'Puis-je changer de pack après achat ?',
              a: 'Oui, vous pouvez upgrader vers un pack supérieur en payant la différence. Contactez notre support pour plus d\'informations.'
            },
          ].map((faq, i) => (
            <div key={i} className="baclib-card p-5">
              <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
              <p className="text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pack Details Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        title={selectedPack?.name}
        description={selectedPack?.duration}
        position="right"
        footer={
          <div className="w-full space-y-3">
            <Button 
              variant="premium" 
              className="w-full baclib-button-glow"
              onClick={handleBuyPack}
            >
              {ButtonLabels.ACHETER_PACK}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={closeDrawer}
            >
              {ButtonLabels.ANNULER}
            </Button>
          </div>
        }
      >
        {selectedPack && (
          <div className="space-y-6">
            {/* Price */}
            <div className="text-center py-4 bg-muted/30 rounded-xl">
              <div className="text-3xl font-bold text-foreground mb-1">
                {selectedPack.priceFormatted}
              </div>
              <p className="text-sm text-muted-foreground">Paiement unique</p>
            </div>

            {/* Description */}
            <div>
              <h4 className="font-semibold text-foreground mb-2">Description</h4>
              <p className="text-muted-foreground">{selectedPack.description}</p>
            </div>

            {/* Contenu du pack (EXACT) */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Contenu du pack</h4>
              <div className="space-y-3">
                {selectedPack.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Access info (EXACT) */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-5 w-5 text-primary" />
                <span className="font-medium text-foreground">Durée d'accès</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Accès valable jusqu'au <strong className="text-foreground">{ACCESS_END_DATE}</strong>
              </p>
            </div>

            {/* Watermark warning (EXACT) */}
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800">
                  {WATERMARK_MESSAGE}
                </p>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Zap, text: 'Accès immédiat' },
                { icon: Shield, text: 'Paiement sécurisé' },
                { icon: FileText, text: 'PDF téléchargeables' },
                { icon: Star, text: 'Support inclus' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <item.icon className="h-4 w-4 text-primary" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Drawer>

      {/* Payment Drawer */}
      <PaymentDrawer 
        isOpen={isPaymentOpen}
        onClose={closePayment}
        item={selectedPack}
        type="pack"
      />
    </div>
  )
}
