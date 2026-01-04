'use client'

import { useState } from 'react'
import PageTitle from '@/components/navigation/PageTitle'
import {
  Button,
  ButtonLabels,
  Card,
  Badge,
  Alert,
  AlertMessages,
  Modal,
  Drawer,
  useToast,
  Input,
  Select,
  Checkbox,
  Textarea,
  FieldErrors,
  EmptyState,
  LoadingState,
  PDFViewer,
} from '@/components/ui-baclib'

export default function ComponentsShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isPDFOpen, setIsPDFOpen] = useState(false)
  const [showLoading, setShowLoading] = useState(false)
  const { success, error, info, warning } = useToast()

  return (
    <div className="baclib-page">
      <div className="baclib-container">
        <PageTitle
          title="Composants UI BacLib"
          subtitle="Bibliothèque de composants réutilisables"
        />

        <div className="space-y-12">
          {/* Buttons */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Buttons</h2>
            <div className="baclib-card p-6">
              <div className="flex flex-wrap gap-3">
                <Button>{ButtonLabels.VOIR}</Button>
                <Button variant="secondary">{ButtonLabels.ANNULER}</Button>
                <Button variant="ghost">{ButtonLabels.EN_SAVOIR_PLUS}</Button>
                <Button variant="link">{ButtonLabels.AUTRES_MATIERES}</Button>
                <Button variant="destructive">{ButtonLabels.RETIRER_FAVORIS}</Button>
                <Button disabled>Disabled</Button>
                <Button isLoading loadingText="Connexion en cours…">
                  {ButtonLabels.SE_CONNECTER}
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium mb-2">Tous les libellés :</h3>
                <div className="flex flex-wrap gap-2 text-xs">
                  {Object.values(ButtonLabels).map((label) => (
                    <span key={label} className="bg-muted px-2 py-1 rounded">{label}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Cards */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Cards</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <Card.Header>
                  <Card.Title>Card Standard</Card.Title>
                  <Card.Description>Description de la card</Card.Description>
                </Card.Header>
                <Card.Content>
                  <p className="text-sm">Contenu de la card</p>
                </Card.Content>
                <Card.Footer>
                  <Button size="sm">{ButtonLabels.VOIR}</Button>
                </Card.Footer>
              </Card>

              <Card variant="interactive">
                <Card.Header>
                  <Card.Title>Card Interactive</Card.Title>
                  <Card.Description>Hover pour voir l'effet</Card.Description>
                </Card.Header>
              </Card>

              <Card variant="premium">
                <Card.Header>
                  <Badge.Premium />
                  <Card.Title className="mt-2">Card Premium</Card.Title>
                </Card.Header>
                <Card.Footer>
                  <Button size="sm">{ButtonLabels.ACHETER_PACK}</Button>
                </Card.Footer>
              </Card>
            </div>
          </section>

          {/* Badges */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Badges</h2>
            <div className="baclib-card p-6">
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
                <Badge variant="info">Info</Badge>
                <Badge.Gratuit />
                <Badge.Premium />
                <Badge.Complet />
                <Badge.Nouveau />
              </div>
            </div>
          </section>

          {/* Alerts */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Alerts / Banners</h2>
            <div className="space-y-4">
              <Alert variant="info" title="Information">
                Ceci est une alerte d'information.
              </Alert>
              <Alert variant="success" title="Succès" onClose={() => {}}>
                Opération réussie !
              </Alert>
              <Alert variant="warning" title="Attention">
                {AlertMessages.COURS_COMPLET}
              </Alert>
              <Alert variant="error" title="Erreur">
                {AlertMessages.PAIEMENT_FONDS}
              </Alert>
            </div>
          </section>

          {/* Toast */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Toast / Snackbar</h2>
            <div className="baclib-card p-6">
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => success('Opération réussie !')}>Toast Success</Button>
                <Button onClick={() => error(AlertMessages.ECHEC_CONNEXION)} variant="destructive">Toast Error</Button>
                <Button onClick={() => info('Information importante')} variant="secondary">Toast Info</Button>
                <Button onClick={() => warning(AlertMessages.COURS_COMPLET)} variant="secondary">Toast Warning</Button>
              </div>
            </div>
          </section>

          {/* Modal & Drawer */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Modal & Drawer</h2>
            <div className="baclib-card p-6">
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => setIsModalOpen(true)}>Ouvrir Modal</Button>
                <Button onClick={() => setIsDrawerOpen(true)} variant="secondary">Ouvrir Drawer</Button>
              </div>
            </div>

            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title="Détails du pack"
              description="Pack Premium Mathématiques"
              footer={
                <>
                  <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                    {ButtonLabels.ANNULER}
                  </Button>
                  <Button onClick={() => setIsModalOpen(false)}>
                    {ButtonLabels.ACHETER_PACK}
                  </Button>
                </>
              }
            >
              <p className="text-muted-foreground">Contenu du modal...</p>
            </Modal>

            <Drawer
              isOpen={isDrawerOpen}
              onClose={() => setIsDrawerOpen(false)}
              title="Paiement"
              position="bottom"
              footer={
                <Button className="w-full">
                  {ButtonLabels.VALIDER_PAIEMENT}
                </Button>
              }
            >
              <p className="text-muted-foreground">Formulaire de paiement...</p>
            </Drawer>
          </section>

          {/* Form Components */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Form Components</h2>
            <div className="baclib-card p-6">
              <div className="space-y-4 max-w-md">
                <Input
                  label="Email"
                  type="email"
                  placeholder="votre@email.com"
                  required
                />
                <Input
                  label="Email avec erreur"
                  type="email"
                  error={FieldErrors.EMAIL_INVALIDE}
                />
                <Input
                  label="Mot de passe"
                  type="password"
                  placeholder="••••••••"
                  required
                  helperText="Minimum 8 caractères"
                />
                <Input
                  label="Mot de passe avec erreur"
                  type="password"
                  error={FieldErrors.MOT_DE_PASSE_COURT}
                />
                <Input
                  label="Champ requis vide"
                  error={FieldErrors.REQUIS}
                />
                <Select
                  label="Filière"
                  required
                  options={[
                    { value: 'scientifique', label: 'Scientifique' },
                    { value: 'litteraire', label: 'Littéraire' },
                    { value: 'economique', label: 'Économique' },
                  ]}
                />
                <Checkbox
                  label="J'accepte les conditions générales d'utilisation"
                />
                <Textarea
                  label="Message"
                  placeholder="Votre message..."
                  rows={3}
                />
              </div>
            </div>
          </section>

          {/* Empty States */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Empty States</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <EmptyState.Favoris />
              </Card>
              <Card>
                <EmptyState.Packs />
              </Card>
              <Card>
                <EmptyState.Cours />
              </Card>
              <Card>
                <EmptyState.CatalogueCours />
              </Card>
            </div>
          </section>

          {/* Loading States */}
          <section>
            <h2 className="text-lg font-semibold mb-4">Loading States</h2>
            <div className="baclib-card p-6">
              <div className="flex flex-wrap gap-3 mb-6">
                <Button onClick={() => setShowLoading(true)} variant="secondary">
                  Afficher Loading Fullscreen
                </Button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="border rounded-lg">
                  <LoadingState size="sm" />
                </div>
                <div className="border rounded-lg">
                  <LoadingState.Connexion size="sm" />
                </div>
                <div className="border rounded-lg">
                  <LoadingState.Paiement size="sm" />
                </div>
                <div className="border rounded-lg">
                  <LoadingState.Telechargement size="sm" />
                </div>
              </div>
              {showLoading && (
                <div onClick={() => setShowLoading(false)}>
                  <LoadingState fullScreen message="Chargement en cours…" />
                </div>
              )}
            </div>
          </section>

          {/* PDF Viewer */}
          <section>
            <h2 className="text-lg font-semibold mb-4">PDF Viewer</h2>
            <div className="baclib-card p-6">
              <Button onClick={() => setIsPDFOpen(true)}>
                {ButtonLabels.VOIR_SUJET_CORRIGE}
              </Button>
              <div className="mt-6">
                <PDFViewer
                  src="https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf"
                  title="Document exemple"
                />
              </div>
            </div>
            <PDFViewer.Modal
              isOpen={isPDFOpen}
              onClose={() => setIsPDFOpen(false)}
              src="https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf"
              title="Annale Bac 2024 - Mathématiques"
            />
          </section>
        </div>
      </div>
    </div>
  )
}
