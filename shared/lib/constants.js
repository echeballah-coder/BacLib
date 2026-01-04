// Libellés boutons prédéfinis (EXACTS)
export const ButtonLabels = {
  VOIR: 'VOIR',
  TELECHARGER: 'TÉLÉCHARGER',
  VOIR_SUJET_CORRIGE: 'VOIR LE SUJET ET CORRIGÉ',
  RETOUR_ANNALES: 'RETOUR AUX ANNALES',
  AUTRES_MATIERES: 'AUTRES MATIÈRES',
  EN_SAVOIR_PLUS: 'EN SAVOIR PLUS',
  DECOUVRIR: 'DÉCOUVRIR',
  ACHETER_PACK: 'ACHETER CE PACK',
  ACCEDER_PACK: 'ACCÉDER AU PACK',
  INSCRIRE_COURS: "S'INSCRIRE À CE COURS",
  COMPLET: 'COMPLET',
  SE_CONNECTER: 'SE CONNECTER',
  CREER_COMPTE: 'CRÉER UN COMPTE',
  RENVOYER_EMAIL: "RENVOYER L'EMAIL",
  MODIFIER_EMAIL: 'MODIFIER MON EMAIL',
  ANNULER: 'ANNULER',
  CONFIRMER: 'CONFIRMER',
  VALIDER_PAIEMENT: 'VALIDER LE PAIEMENT',
  ENREGISTRER: 'ENREGISTRER',
  AJOUTER_FAVORIS: 'AJOUTER AUX FAVORIS',
  RETIRER_FAVORIS: 'RETIRER DES FAVORIS',
  FILTRER: 'FILTRER',
}

// Messages d'erreur de formulaire (EXACTS)
export const FieldErrors = {
  REQUIS: '⚠ Ce champ est requis',
  EMAIL_INVALIDE: "⚠ Format d'email invalide",
  MOT_DE_PASSE_COURT: '⚠ Mot de passe trop court (min. 8 caractères)',
}

// Messages d'erreur prédéfinis (EXACTS)
export const AlertMessages = {
  PAIEMENT_FONDS: "⚠ Paiement refusé : fonds insuffisants. Aucun débit n'a été effectué.",
  PAIEMENT_CARTE_EXPIREE: '⚠ Paiement refusé : carte expirée. Vérifiez vos informations ou essayez un autre moyen.',
  COURS_COMPLET: '⚠ Ce cours est complet – Plus aucune place disponible.',
  ECHEC_CONNEXION: '⚠ Échec de connexion – Veuillez réessayer plus tard.',
}

// Messages de chargement (EXACTS)
export const LoadingMessages = {
  DEFAULT: 'Chargement en cours…',
  CONNEXION: 'Connexion en cours…',
  PAIEMENT: 'Paiement en cours…',
  TELECHARGEMENT: 'Téléchargement en cours…',
}

// Messages vides (EXACTS)
export const EmptyMessages = {
  FAVORIS: "Vous n'avez pas encore ajouté de favoris.",
  MES_PACKS: "Vous n'avez pas encore acheté de pack Premium.",
  MES_COURS: "Vous n'êtes inscrit à aucun cours pour le moment.",
  CATALOGUE_COURS: 'Aucun cours trouvé.',
  PROFIL: "Vous n'avez pas encore configuré votre profil.",
}

// PDF Fallback (EXACT)
export const PDF_FALLBACK_MESSAGE = 'Votre document ne se charge pas ? Cliquez pour réessayer…'

// Catégories de contenu (EXACT)
export const CATEGORIES = [
  { id: 'cours', label: 'Cours complets' },
  { id: 'fiches', label: 'Fiches de révision' },
  { id: 'exercices', label: 'Exercices corrigés' },
  { id: 'examens', label: 'Examens blancs' },
  { id: 'annales', label: 'Annales Bac' },
  { id: 'methodologie', label: 'Méthodologie' },
]

// Libellés des catégories
export const CATEGORY_LABELS = {
  'cours': 'Cours complets',
  'fiches': 'Fiches de révision',
  'exercices': 'Exercices corrigés',
  'examens': 'Examens blancs',
  'annales': 'Annales Bac',
  'methodologie': 'Méthodologie',
}

// Formater le slug pour affichage
export function formatSlug(slug) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
