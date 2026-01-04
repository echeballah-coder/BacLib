# A) Inventaire Technique — BacLib V1

**Date d'audit** : 2026-01-04  
**Repository** : https://github.com/echeballah-coder/BacLib  
**Branche analysée** : main

---

## Stack Technique Détectée

### Framework & Runtime
- **Next.js** : 14.2.3 (App Router)
- **React** : 18
- **Node.js** : Compatible (aucune contrainte de version spécifiée)
- **Package Manager** : Yarn 1.22.22 (spécifié dans packageManager)

### Styling & UI
- **Tailwind CSS** : 3.4.1
- **PostCSS** : 8
- **Autoprefixer** : 10.4.19
- **Design System** : shadcn/ui style "new-york" (components.json)
- **Bibliothèque d'icônes** : lucide-react 0.516.0
- **Thèmes** : next-themes 0.4.6 (support dark mode)

### Composants UI (Radix UI)
- 40+ composants Radix UI installés (@radix-ui/react-*)
- Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu, etc.
- Navigation Menu, Popover, Select, Slider, Switch, Tabs, Toast, Tooltip

### Bibliothèques Additionnelles
- **État & Formulaires** :
  - react-hook-form 7.58.1
  - @hookform/resolvers 5.1.1
  - zod 3.25.67 (validation de schémas)
- **Utilitaires UI** :
  - class-variance-authority 0.7.1
  - clsx 2.1.1
  - tailwind-merge 3.3.1
  - cmdk 1.1.1 (command palette)
  - sonner 2.0.5 (notifications toast)
  - vaul 1.1.2 (drawer mobile)
- **Data & Tables** :
  - @tanstack/react-table 8.21.3
  - recharts 2.15.3
- **Dates** :
  - date-fns 4.1.0
  - react-day-picker 9.7.0
- **Carousels & Media** :
  - embla-carousel-react 8.6.0
- **Autres** :
  - input-otp 1.4.2
  - react-resizable-panels 3.0.3

### Backend & Base de Données
- **MongoDB** : 6.6.0 (driver officiel)
- **API HTTP** : axios 1.10.0
- **Identifiants uniques** : uuid 9.0.1

### Configuration Build & Dev
- **Output** : standalone (next.config.js)
- **Images** : unoptimized
- **Webpack** : Configuration personnalisée (polling, watchers optimisés)
- **Server Components** : mongodb dans serverComponentsExternalPackages

---

## Commandes Disponibles

```bash
# Développement (avec limitation mémoire et polling)
npm run dev
# ou
yarn dev

# Développement sans reload automatique
npm run dev:no-reload

# Développement avec webpack standard
npm run dev:webpack

# Build production
npm run build
# ou
yarn build

# Démarrage production
npm start
# ou
yarn start
```

**Note** : Aucune commande `lint` ou `test` n'est définie dans package.json.

---

## Arborescence du Projet

### Structure Top-Level
```
baclib-clone/
├── .emergent/              ⚠️ EMPREINTE EMERGENT.SH
│   ├── emergent.yml
│   └── summary.txt
├── app/                    Next.js App Router
├── components/             Composants React
│   ├── navigation/
│   ├── ui/                 shadcn/ui components
│   └── ui-baclib/          Custom BacLib components
├── hooks/
├── lib/
│   ├── constants.js
│   └── utils.js
├── tests/                  (vide, seulement __init__.py)
├── .gitconfig
├── .gitignore
├── components.json
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── test_result.md
```

### Routes App (15 pages identifiées)

**Pages Publiques** :
1. `/` → `app/page.js` (Landing page SaaS)
2. `/login` → `app/login/page.js`
3. `/register` → `app/register/page.js`
4. `/verify-email` → `app/verify-email/page.js`
5. `/packs` → `app/packs/page.js` (Packs Premium)
6. `/courses` → `app/courses/page.js` (Cours de soutien)
7. `/ui-components` → `app/ui-components/page.js` (Démo composants)

**Routes Dynamiques Bibliothèque** :
8. `/[filiereSlug]/[matiereSlug]` → Matière (hub catégories)
9. `/[filiereSlug]/[matiereSlug]/[categorySlug]` → Liste ressources
10. `/[filiereSlug]/[matiereSlug]/[categorySlug]/[resourceSlug]` → Détail ressource
11. `/[filiereSlug]/[matiereSlug]/annales` → Liste annales
12. `/[filiereSlug]/[matiereSlug]/annales/[resourceSlug]` → Détail annale

**Espace Compte (/account/*)** :
13. `/account/dashboard` → Tableau de bord
14. `/account/profile` → Profil utilisateur
15. `/account/favorites` → Favoris
16. `/account/packs` → Mes packs premium
17. `/account/courses` → Mes cours de soutien
18. `/account/courses/[courseId]` → Détail d'un cours
19. `/account/publish-course` → Publier un cours (prof)
20. `/account/suspended` → Compte suspendu

**API** :
- `/api/[[...path]]` → Catch-all route (route.js)

### Composants Clés

**Navigation** (`components/navigation/`) :
- `AppHeader.jsx` : Header fixe responsive
- `HamburgerMenuDrawer.jsx` : Menu mobile
- `BackButton.jsx` : Bouton retour contextuel
- `PageTitle.jsx` : Titre de page

**UI BacLib Custom** (`components/ui-baclib/`) :
- `Button.jsx`, `Card.jsx`, `Badge.jsx`, `Alert.jsx`
- `Modal.jsx`, `Drawer.jsx`, `Toast.jsx`
- `FormComponents.jsx` : Input, Select, Checkbox, Textarea
- `EmptyState.jsx`, `LoadingState.jsx`
- `PDFViewer.jsx` : Visualiseur PDF plein écran
- `PaymentDrawer.jsx` : Drawer paiement (packs/cours)

**shadcn/ui** (`components/ui/`) :
- 60+ composants UI (accordion, avatar, calendar, chart, etc.)

---

## Variables d'Environnement Attendues

D'après `next.config.js` et `app/api/[[...path]]/route.js` :

```bash
# MongoDB
MONGO_URL=            # Connection string MongoDB
DB_NAME=              # Nom de la base de données

# CORS
CORS_ORIGINS=         # Origines autorisées (défaut: *)
```

**⚠️ Aucun fichier `.env.example` n'est présent dans le repo.**

---

## Conventions de Routing

### App Router (Next.js 14)
- **Pages Server Components par défaut**
- **Client Components** : marqués `'use client'` (quasi toutes les pages)
- **Layouts** : 
  - Root layout : `app/layout.js`
  - Account layout : `app/account/layout.js` (sidebar navigation)
- **Dynamic Routes** : Segments entre crochets `[slug]`
- **Catch-All Routes** : `[[...path]]` pour l'API

### Gestion de l'État
- **React useState** pour l'interactivité (modals, formulaires, filtres)
- **useRouter** (next/navigation) pour navigation programmatique
- **Custom hook** : `useRole()` dans account/layout.js (context de rôle étudiant/prof)

### Data Management
- **Toutes les données sont hardcodées** dans les fichiers de pages
- Constantes centralisées dans `lib/constants.js`
- Aucune intégration API backend réelle (mocks uniquement)

---

## Intégrations Existantes

### ✅ Présentes (Frontend uniquement)
- **MongoDB Client** : Installé mais non utilisé (seulement dans API catch-all basique)
- **API Route** : `/api/[[...path]]` route.js avec endpoints `/status` (GET/POST)
- **PDF Viewer** : Composant custom avec fallback message

### ❌ Absentes
- **Authentification** : Aucune (formulaires mockés)
- **Paiement** : Aucune intégration (drawer UI uniquement)
- **Email** : Aucune (messages "email envoyé" mockés)
- **Storage/CDN** : Aucun (pas de gestion fichiers)
- **Analytics** : Aucun
- **Monitoring** : Aucun

---

## Métadonnées du Projet

**Taille** : 106 fichiers, 0.38 MB total  
**Créé le** : 2026-01-04T05:23:30+00:00Z (selon .emergent/emergent.yml)  
**Job ID emergent.sh** : 15f80e4d-9fbf-4dc1-86a2-dd9592a8c32a  
**Image Docker emergent** : nextjs_mongo_shadcn_base_image_cloud_arm:release-24122025-1

---

## Résumé des Capacités Actuelles

### ✅ Fonctionnel
- Landing page SaaS professionnelle complète
- Navigation responsive mobile-first
- Système de composants UI cohérent
- Flows utilisateur complets (UI seulement)
- Routage dynamique filière/matière/ressource
- Visualisation PDF
- Formulaires login/register (UI)
- Pages premium packs et courses (UI)
- Espace compte (UI dashboard/profil/favoris/mes-packs/mes-cours)

### ❌ Non Implémenté (Backend requis)
- Authentification réelle
- Vérification email
- Accès premium conditionnel (guards serveur)
- Paiement réel
- Stockage et gestion de fichiers
- Backend MongoDB fonctionnel
- API CRUD pour contenus
- Système de favoris persistant
- Achat et attribution de packs
- Inscription et accès aux cours

---

**Conclusion Inventaire** : Le projet dispose d'une base frontend **très solide et professionnelle**, avec une UI/UX SaaS moderne complète. Toutefois, **aucun backend fonctionnel n'existe** : tout est mocké. La transition vers FULLSTACK V1 nécessitera l'implémentation complète de la couche serveur (auth, DB, accès, paiement) en conservant l'UI existante.
