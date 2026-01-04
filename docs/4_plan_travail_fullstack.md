# D) Plan de Travail FULLSTACK V1 — BacLib

**Date** : 2026-01-04  
**Objectif** : Transformer BacLib frontend-only → **FULLSTACK V1 Production-Ready**  
**Contrainte** : **Conserver le rendu UI/UX existant sans régression**

---

## Synthèse Exécutive

### État Actuel (Audit 2026-01-04)

**✅ Forces** :
- Frontend SaaS professionnel et complet (96% conforme aux specs UX/UI)
- Design System cohérent (BacLib + shadcn/ui)
- 15 pages Next.js App Router avec routing dynamique
- Mobile-first responsive parfait
- Composants réutilisables de qualité

**❌ Faiblesses Critiques** :
- **0% Backend fonctionnel** (auth, DB, API, paiement absents)
- Toutes données hardcodées (impossible à scaler)
- Aucune protection routes premium
- Aucun test automatisé
- Empreinte emergent.sh (dossier `.emergent/`)

**📊 Score Conformité Global** : **54%** (Frontend: 96% / Backend: 5%)

### Faisabilité V1 FULLSTACK

**✅ FAISABLE** sur base existante. Le frontend est **production-ready** côté UI/UX. **L'effort principal (80%) concerne le backend** :
- Architecture Backend (auth, DB, API)
- Intégration paiement (CIB/Satim/Chargily pour Algérie)
- Sécurité (guards, rate limiting, validation)
- Email transactionnel
- Storage fichiers + watermarking PDF

**Estimation globale** : **8-12 semaines** (1-2 devs fullstack)

---

## Backlog Priorisé — Épics & Tickets

### Légende

**Priorité** :
- 🔴 **P0 BLOQUANT** : Critique pour MVP fonctionnel
- 🟠 **P1 MAJEUR** : Important pour production
- 🟡 **P2 MINEUR** : Polish & optimisations

**Estimation** :
- **S** (Small) : 1-3 jours
- **M** (Medium) : 4-7 jours
- **L** (Large) : 8-15 jours
- **XL** (Extra Large) : 15+ jours

---

## 🔴 PRIORITÉ 0 — BLOQUANTS (MVP FULLSTACK)

### EPIC 1 : Authentification & Sécurité

#### Ticket 1.1 : Système d'Authentification JWT
**Priorité** : 🔴 P0  
**Estimation** : **M** (5-7j)

**Objectif** :
Implémenter authentification complète avec JWT, sessions serveur, et protection routes.

**Fichiers Impactés** :
- **Nouveaux** : 
  - `lib/auth.js` (génération/validation JWT)
  - `middleware.js` (Next.js middleware)
  - `app/api/auth/login/route.js`
  - `app/api/auth/register/route.js`
  - `app/api/auth/logout/route.js`
  - `app/api/auth/me/route.js`
- **Modifiés** :
  - `app/login/page.js` (appel API réel)
  - `app/register/page.js` (appel API réel)
  - `app/layout.js` (provider auth context)

**Dépendances** :
- Aucune (priorité absolue)

**Critères d'Acceptation** :
- [ ] Collection `users` MongoDB créée (schema: email, password_hash, firstName, lastName, phone, role, emailVerified, createdAt)
- [ ] API `/api/auth/register` → Création user + hash bcrypt + token JWT retourné
- [ ] API `/api/auth/login` → Vérif credentials + token JWT retourné
- [ ] API `/api/auth/logout` → Invalidation token (blacklist ou expiration courte)
- [ ] API `/api/auth/me` → Retour user connecté (avec token)
- [ ] Middleware Next.js protège `/account/*` → redirect `/login` si non auth
- [ ] Formulaires login/register appellent vraies API (supprimer setTimeout mocks)
- [ ] Cookie httpOnly pour JWT (ou localStorage + refresh token)
- [ ] Test manuel : Register → Login → Accès /account/dashboard → Logout → Redirect login

---

#### Ticket 1.2 : Vérification Email
**Priorité** : 🔴 P0  
**Estimation** : **S** (3j)

**Objectif** :
Envoyer email de vérification à l'inscription, bloquer accès compte tant que email non vérifié.

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/api/auth/send-verification/route.js`
  - `app/api/auth/verify-email/route.js`
  - `lib/email.js` (wrapper Resend/Sendgrid)
- **Modifiés** :
  - `app/verify-email/page.js` (appel API verify avec token)
  - `app/api/auth/register/route.js` (envoi email auto)
  - `middleware.js` (bloquer si emailVerified=false)

**Dépendances** :
- Ticket 1.1 (Auth JWT)
- Service email (Resend, Sendgrid, ou Nodemailer)

**Critères d'Acceptation** :
- [ ] Collection `email_verifications` (token, userId, expiresAt)
- [ ] À register, email envoyé avec lien `/verify-email?token=XXX`
- [ ] API `/api/auth/verify-email` (POST token) → marque user.emailVerified=true
- [ ] Middleware bloque routes /account/* si emailVerified=false → redirect /verify-email
- [ ] Bouton "Renvoyer l'email" fonctionnel (API `/api/auth/send-verification`)
- [ ] Expiration token après 24h
- [ ] Test : Register → Clic lien email → Compte vérifié → Accès dashboard

---

#### Ticket 1.3 : Rate Limiting & Sécurité API
**Priorité** : 🔴 P0  
**Estimation** : **S** (2j)

**Objectif** :
Protéger endpoints contre brute force, DDoS, et ajouter rate limiting.

**Fichiers Impactés** :
- **Nouveaux** :
  - `middleware/rateLimit.js`
- **Modifiés** :
  - `app/api/auth/*/route.js` (tous endpoints auth)
  - `next.config.js` (headers CORS restrictifs)

**Dépendances** :
- Ticket 1.1 (Auth)

**Critères d'Acceptation** :
- [ ] Rate limit : 5 tentatives login/10min par IP
- [ ] Rate limit : 3 register/heure par IP
- [ ] CORS_ORIGINS obligatoire en production (exit valeur `*`)
- [ ] Validation Zod sur body de toutes API routes
- [ ] Erreurs 429 (Too Many Requests) retournées si dépassement
- [ ] Test : 6ème tentative login échoue avec 429

---

### EPIC 2 : Base de Données & API CRUD

#### Ticket 2.1 : Collections MongoDB & Seed Data
**Priorité** : 🔴 P0  
**Estimation** : **M** (4j)

**Objectif** :
Créer toutes collections MongoDB + script seed pour données initiales (filières, matières, ressources).

**Fichiers Impactés** :
- **Nouveaux** :
  - `lib/db.js`(connexion MongoDB centralisée)
  - `scripts/seed.js` (population DB)
  - `models/` (schemas Mongoose ou validations Zod)
    - `models/User.js`
    - `models/Filiere.js`
    - `models/Matiere.js`
    - `models/Ressource.js`
    - `models/Pack.js`
    - `models/Course.js`
    - `models/PackPurchase.js`
    - `models/CourseEnrollment.js`
    - `models/Favorite.js`
    - `models/Payment.js`

**Dépendances** :
- MongoDB configuré (MONGO_URL, DB_NAME)

**Critères d'Acceptation** :
- [ ] 10 collections créées (users, filieres, matieres, ressources, packs, courses, pack_purchases, course_enrollments, favorites, payments)
- [ ] Script `npm run seed` popule :
  - 6 filières 3AS (Sciences Exp., Maths, Sciences Tech., Gestion Éco., Lettres Philo, Langues)
  - Matières par filière (hardcodées actuellement dans app/page.js)
  - 20+ ressources exemple (cours, fiches, exercices, annales)
  - 3 packs (Pack Global, Intensif, Dernière Ligne)
  - 5 cours de soutien
- [ ] Indexes créés (email unique, filiereId + matiereId, etc.)
- [ ] Test : `npm run seed` → MongoDB populated → Mongo Compass confirme données

---

#### Ticket 2.2 : API Bibliothèque (Filières, Matières, Ressources)
**Priorité** : 🔴 P0  
**Estimation** : **M** (5j)

**Objectif** :
Créer endpoints API pour remplacer données hardcodées bibliothèque.

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/api/filieres/route.js` (GET)
  - `app/api/filieres/[id]/matieres/route.js` (GET)
  - `app/api/ressources/route.js` (GET avec query filiere, matiere, categorie)
  - `app/api/ressources/[id]/route.js` (GET)
- **Modifiés** :
  - `app/page.js` (fetch API `/api/filieres`)
  - `app/[filiereSlug]/[matiereSlug]/page.js` (fetch API `/api/filieres/X/matieres`)
  - `app/[filiereSlug]/[matiereSlug]/[categorySlug]/page.js` (fetch API `/api/ressources?filiere=X&matiere=Y&categorie=Z`)

**Dépendances** :
- Ticket 2.1 (Collections DB)

**Critères d'Acceptation** :
- [ ] GET `/api/filieres` → Liste 6 filières
- [ ] GET `/api/filieres/[id]/matieres` → Matières de la filière
- [ ] GET `/api/ressources?filiere=X&matiere=Y&categorie=cours` → Ressources filtrées
- [ ] GET `/api/ressources/[id]` → Détail ressource (titre, description, isPremium, pdfUrl, etc.)
- [ ] Homepage dynamique (fetch filières depuis API)
- [ ] Pages matière/catégorie dynamiques (exit HARDCODE)
- [ ] Test : Homepage affiche filières depuis DB → Clic Sciences Exp → Fetch matières DB

---

#### Ticket 2.3 : API Packs Premium
**Priorité** : 🔴 P0  
**Estimation** : **S** (3j)

**Objectif** :
API pour lister packs et vérifier propriété élève.

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/api/packs/route.js` (GET)
  - `app/api/packs/[id]/route.js` (GET)
  - `app/api/users/me/packs/route.js` (GET packs possédés)
- **Modifiés** :
  - `app/packs/page.js` (fetch API `/api/packs`)
  - `app/account/packs/page.js` (fetch `/api/users/me/packs`)

**Dépendances** :
- Ticket 2.1 (Collections DB)
- Ticket 1.1 (Auth pour `/users/me/*`)

**Critères d'Acceptation** :
- [ ] GET `/api/packs` → Liste 3 packs (Global, Intensif, Dernière Ligne)
- [ ] GET `/api/packs/[id]` → Détail pack (features, price, etc.)
- [ ] GET `/api/users/me/packs` (auth requis) → Packs achetés par user connecté
- [ ] Page `/packs` dynamique (fetch depuis DB)
- [ ] Page `/account/packs` affiche packs possédés (ou vide si aucun)
- [ ] Test : Fetch packs → Affichage correct sur /packs

---

#### Ticket 2.4 : API Cours de Soutien
**Priorité** : 🔴 P0  
**Estimation** : **S** (3j)

**Objectif** :
API pour lister cours, filtrer, et vérifier inscriptions.

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/api/courses/route.js` (GET avec filtres)
  - `app/api/courses/[id]/route.js` (GET)
  - `app/api/users/me/courses/route.js` (GET cours inscrits)
- **Modifiés** :
  - `app/courses/page.js` (fetch API `/api/courses`)
  - `app/account/courses/page.js` (fetch `/api/users/me/courses`)

**Dépendances** :
- Ticket 2.1 (Collections DB)
- Ticket 1.1 (Auth)

**Critères d'Acceptation** :
- [ ] GET `/api/courses?matiere=Maths&format=En ligne` → Cours filtrés
- [ ] GET `/api/courses/[id]` → Détail cours (prof, date, places, price, etc.)
- [ ] GET `/api/users/me/courses` (auth) → Cours inscrits par user
- [ ] Page `/courses` dynamique (fetch DB + filtres backend)
- [ ] Page `/account/courses` affiche cours inscrits
- [ ] Gestion `places` : si 0 → badge "Complet" + bouton disabled
- [ ] Test : Filtrer par matière/filière → Résultats corrects

---

### EPIC 3 : Paiement & Transactions

#### Ticket 3.1 : Intégration Gateway Paiement (CIB/Satim/Chargily)
**Priorité** : 🔴 P0  
**Estimation** : **L** (8-10j)

**Objectif** :
Intégrer une gateway de paiement algérienne (CIB, Satim, ou Chargily) pour achats packs & cours.

**Fichiers Impactés** :
- **Nouveaux** :
  - `lib/payment.js` (wrapper gateway)
  - `app/api/payments/create-checkout/route.js` (init paiement)
  - `app/api/payments/webhook/route.js` (callback paiement)
  - `app/api/payments/verify/route.js` (vérif status)
- **Modifiés** :
  - `components/ui-baclib/PaymentDrawer.jsx` (appel API checkout)
  - `app/account/packs/page.js` (afficher packs après achat)
  - `app/account/courses/page.js` (afficher cours après inscription)

**Dépendances** :
- Ticket 2.3, 2.4 (API Packs & Courses)
- Compte marchand gateway (CIB/Satim/Chargily)

**Critères d'Acceptation** :
- [ ] Collection `payments` (userId, type, itemId, amount, status, gatewayTransactionId, createdAt)
- [ ] POST `/api/payments/create-checkout` (body: {type: 'pack'|'course', itemId}) → URL checkout gateway
- [ ] PaymentDrawer redirige vers URL checkout
- [ ] Webhook `/api/payments/webhook` (POST gateway) → Vérifie signature + met à jour payment.status
- [ ] Si payment success :
  - type='pack' → Créer `pack_purchases` (userId, packId, purchasedAt, expiresAt=31/07/2026)
  - type='course' → Créer `course_enrollments` (userId, courseId, enrolledAt), décrémenter course.places
- [ ] Gestion erreurs paiement : fonds insuffisants, carte expirée (messages AlertMessages)
- [ ] Test E2E : Acheter Pack Global → Paiement CIB → Webhook success → Pack visible dans /account/packs

---

#### Ticket 3.2 : Guards Premium (Accès Conditionnel)
**Priorité** : 🔴 P0  
**Estimation** : **M** (4j)

**Objectif** :
Bloquer accès ressources premium si élève n'a pas acheté pack requis.

**Fichiers Impactés** :
- **Nouveaux** :
  - `lib/guards.js` (helpers vérif accès)
  - `app/api/ressources/[id]/check-access/route.js`
- **Modifiés** :
  - `app/[filiereSlug]/[matiereSlug]/annales/[resourceSlug]/page.js` (check access avant afficher PDF)
  - Server Components ou middleware selon architecture

**Dépendances** :
- Ticket 3.1 (Paiement)
- Ticket 2.2 (API Ressources)

**Critères d'Acceptation** :
- [ ] Ressources marquées `isPremium: true` en DB
- [ ] API `/api/ressources/[id]/check-access` (auth requis) → { hasAccess: true|false, reason: 'pack_required'|'course_required' }
- [ ] Si hasAccess=false → Afficher modal "🔒 Contenu Premium — Acheter pack pour accéder" + CTA vers /packs
- [ ] Si hasAccess=true → Afficher PDF normalement
- [ ] Vérif côté serveur (middleware ou API route) : pas de bypass client possible
- [ ] Test : User sans pack → Clic annale premium → Blocage + Modal → Achat pack → Accès débloqué

---

### EPIC 4 : Email Transactionnel

#### Ticket 4.1 : Templates & Envoi Emails
**Priorité** : 🔴 P0  
**Estimation** : **M** (4j)

**Objectif** :
Configurer service email (Resend/Sendgrid) et créer templates pour vérif, confirmation achat, cours.

**Fichiers Impactés** :
- **Nouveaux** :
  - `lib/email.js` (déjà créé en 1.2, étendre)
  - `emails/templates/` (HTML templates)
    - `verify-email.html`
    - `pack-purchase-confirmation.html`
    - `course-enrollment-confirmation.html`
    - `payment-failed.html`
- **Modifiés** :
  - `app/api/auth/register/route.js` (email verify)
  - `app/api/payments/webhook/route.js` (emails confirmation)

**Dépendances** :
- Ticket 1.2 (Verify email)
- Ticket 3.1 (Paiement)
- Compte Resend ou Sendgrid

**Critères d'Acceptation** :
- [ ] 4 templates HTML professionnels (logo BacLib, couleurs brand)
- [ ] Email vérif : lien cliquable, expiration 24h
- [ ] Email confirmation pack : nom pack, prix, date achat, accès jusqu'au 31/07/2026
- [ ] Email confirmation cours : titre cours, prof, date, lieu/format
- [ ] Email paiement échoué : raison (fonds insuffisants, carte expirée), lien réessayer
- [ ] Tous emails envoyés asynchroneusement (pas de blocage API response)
- [ ] Test : Register → Email reçu → Clic lien → Compte vérifié

---

### EPIC 5 : Storage Fichiers & Watermarking

#### Ticket 5.1 : Upload & Stockage PDF
**Priorité** : 🔴 P0  
**Estimation** : **M** (5j)

**Objectif** :
Permettre upload PDF par admin/prof, stocker sur S3 ou local, générer URLs signées.

**Fichiers Impactés** :
- **Nouveaux** :
  - `lib/storage.js` (wrapper S3 ou local fs)
  - `app/api/upload/route.js` (upload endpoint)
  - `app/api/ressources/[id]/download/route.js` (URL signée ou stream)
- **Modifiés** :
  - `components/ui-baclib/PDFViewer.jsx` (fetch URL signée)
  - `app/account/publish-course/page.js` (upload PDF cours)

**Dépendances** :
- AWS S3 (ou Cloudinary, ou local storage)

**Critères d'Acceptation** :
- [ ] POST `/api/upload` (auth admin/prof) → Upload PDF → Retour fileId, url
- [ ] Ressources DB contiennent `pdfFileId` référençant fichier
- [ ] GET `/api/ressources/[id]/download` → URL signée (expiration 1h) ou stream PDF
- [ ] PDFViewer.jsx fetch URL signée (pas d'accès direct public aux fichiers)
- [ ] Limite taille fichier : 50MB
- [ ] Validation : seuls PDF acceptés (MIME type check)
- [ ] Test : Admin upload PDF → Fichier stocké S3 → Élève ouvre ressource → PDF affiché

---

#### Ticket 5.2 : Watermarking PDF
**Priorité** : 🟠 P1  
**Estimation** : **M** (5j)

**Objectif** :
Ajouter filigrane nom élève sur PDF téléchargés (packs premium uniquement).

**Fichiers Impactés** :
- **Nouveaux** :
  - `lib/watermark.js` (PDF manipulation, lib pdf-lib ou hummus)
- **Modifiés** :
  - `app/api/ressources/[id]/download/ route.js` (watermarking avant envoi)

**Dépendances** :
- Ticket 5.1 (Storage PDF)
- Librairie pdf-lib ou hummus pour Node.js

**Critères d'Acceptation** :
- [ ] GET `/api/ressources/[id]/download` (auth requis, isPremium=true) → PDF watermarked avec "Nom Prénom - Email"
- [ ] Watermark diagonal en transparence sur toutes pages
- [ ] Génération à la volée (pas de stockage watermarked versions, sauf si cache)
- [ ] Message UI conforme : "Les ressources du pack seront filigranées au nom de l'élève" (WATERMARK_MESSAGE déjà présent)
- [ ] Test : Élève avec pack télécharge fiche → PDF contient son nom/email en filigrane

---

## 🟠 PRIORITÉ 1 — MAJEURS (Production-Ready)

### EPIC 6 : Refactoring & Optimisations

#### Ticket 6.1 : Centraliser Données Hardcodées
**Priorité** : 🟠 P1  
**Estimation** : **S** (2j)

**Objectif** :
Supprimer duplication constantes (FILIERES, MATIERES, PACKS, COURSES) après migration API.

**Fichiers Impactés** :
- **Supprimés** :
  - Variables locales dans `app/page.js`, `app/packs/page.js`, `app/courses/page.js`
- **Modifiés** :
  - Toutes pages passent par API fetch

**Dépendances** :
- Tickets 2.2, 2.3, 2.4 (API)

**Critères d'Acceptation** :
- [ ] Aucune donnée métier hardcodée dans composants React
- [ ] Toutes données proviennent de fetch API
- [ ] lib/constants.js conserve uniquement labels UI (ButtonLabels, AlertMessages, etc.)
- [ ] Test : Build production → Aucune warning duplication → Pages fonctionnelles

---

#### Ticket 6.2 : Server Components Optimization
**Priorité** : 🟠 P1  
**Estimation** : **S** (3j)

**Objectif** :
Convertir pages statiques en Server Components pour bénéfices SSR.

**Fichiers Impactés** :
- **Modifiés** :
  - `app/page.js` (retirer 'use client', fetch server-side)
  - `app/packs/page.js` (idem)
  - `app/[filiereSlug]/[matiereSlug]/page.js` (idem)
  - Garder Client Components pour pages avec state (login, register, account/*)

**Dépendances** :
- Ticket 6.1 (API fetch)

**Critères d'Acceptation** :
- [ ] Homepage, /packs, /courses, pages bibliothèque → Server Components
- [ ] Pages avec formulaires/interactivité → Client Components conservés
- [ ] SEO amélioré (meta tags dynamiques par page)
- [ ] Lighthouse Performance score > 85
- [ ] Test : View source page → HTML pré-rendu visible

---

#### Ticket 6.3 : Tests Unitaires Critiques
**Priorité** : 🟠 P1  
**Estimation** : **M** (5j)

**Objectif** :
Ajouter tests Jest + React Testing Library sur composants et API routes critiques.

**Fichiers Impactés** :
- **Nouveaux** :
  - `__tests__/components/Button.test.jsx`
  - `__tests__/components/FormComponents.test.jsx`
  - `__tests__/api/auth/login.test.js`
  - `__tests__/api/payments/checkout.test.js`
  - `jest.config.js`
  - `jest.setup.js`

**Dépendances** :
- Jest, @testing-library/react, @testing-library/jest-dom

**Critères d'Acceptation** :
- [ ] Config Jest + React Testing Library
- [ ] Tests composants : Button, Card, FormComponents (validation input)
- [ ] Tests API : `/api/auth/login`, `/api/auth/register`, `/api/payments/create-checkout`
- [ ] Coverage > 60% sur `components/ui-baclib/`, > 40% sur `app/api/`
- [ ] CI : `npm test` passe avant merge
- [ ] Test : `npm test` → Tous tests verts

---

#### Ticket 6.4 : Documentation API (Swagger/OpenAPI)
**Priorité** : 🟠 P1  
**Estimation** : **S** (2j)

**Objectif** :
Documenter toutes API routes avec Swagger pour dev frontend/backend.

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/api/docs/route.js` (Swagger UI)
  - `openapi.yaml` (spec OpenAPI 3.0)

**Dépendances** :
- swagger-ui-express ou next-swagger-doc

**Critères d'Acceptation** :
- [ ] Route `/api/docs` affiche Swagger UI
- [ ] Toutes routes API documentées (auth, filieres, packs, courses, payments)
- [ ] Schémas Request/Response Zod exportés en OpenAPI
- [ ] Test : Naviguer `/api/docs` → Tous endpoints visibles → Try it out fonctionnel

---

### EPIC 7 : UX & Features Manquantes

#### Ticket 7.1 : Page "Mot de Passe Oublié"
**Priorité** : 🟠 P1  
**Estimation** : **S** (3j)

**Objectif** :
Implémenter flow reset password (email → lien → nouveau mot de passe).

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/forgot-password/page.js`
  - `app/reset-password/page.js`
  - `app/api/auth/forgot-password/route.js`
  - `app/api/auth/reset-password/route.js`
  - `emails/templates/reset-password.html`

**Dépendances** :
- Ticket 4.1 (Email service)

**Critères d'Acceptation** :
- [ ] Collection `password_resets` (token, userId, expiresAt)
- [ ] POST `/api/auth/forgot-password` (body: email) → Email avec lien `/reset-password?token=XXX`
- [ ] GET `/reset-password?token=XXX` → Affiche formulaire nouveau mot de passe
- [ ] POST `/api/auth/reset-password` (token + newPassword) → Hash + update user.password_hash
- [ ] Expiration token 1h
- [ ] Lien dans login page fonctionnel
- [ ] Test : Oublié MDP → Email reçu → Clic lien → Nouveau MDP → Login OK

---

#### Ticket 7.2 : Système Favoris Persistant
**Priorité** : 🟠 P1  
**Estimation** : **S** (3j)

**Objectif** :
Permettre élèves d'ajouter/retirer ressources en favoris (persistance DB).

**Fichiers Impactés** :
- **Nouveaux** :
  - `app/api/users/me/favorites/route.js` (GET, POST, DELETE)
- **Modifiés** :
  - `app/account/favorites/page.js` (fetch API)
  - Pages ressources (bouton "Ajouter aux favoris" avec toggle)

**Dépendances** :
- Ticket 2.2 (API Ressources)

**Critères d'Acceptation** :
- [ ] Collection `favorites` (userId, ressourceId, addedAt)
- [ ] GET `/api/users/me/favorites` → Liste ressources favorites
- [ ] POST `/api/users/me/favorites` (body: ressourceId) → Ajouter favori
- [ ] DELETE `/api/users/me/favorites/[id]` → Retirer favori
- [ ] Bouton ❤️ sur pages ressources toggle favori
- [ ] Page `/account/favorites` affiche favoris (ou EmptyState si vide)
- [ ] Test : Ajouter 2 ressources en favoris → Voir dans /account/favorites → Retirer 1 → Liste mise à jour

---

## 🟡 PRIORITÉ 2 — POLISH (Post-MVP)

### EPIC 8 : Optimisations Performance

#### Ticket 8.1 : Images Optimization
**Priorité** : 🟡 P2  
**Estimation** : **S** (1j)

**Objectif** :
Activer Next.js Image optimization et remplacer `<img>` par `<Image>`.

**Fichiers Impactés** :
- **Modifiés** :
  - `next.config.js` (retirer `images: { unoptimized: true }`)
  - Tous fichiers avec `<img>` (si présents)

**Critères d'Acceptation** :
- [ ] next.config.js: `images: { unoptimized: false }`
- [ ] Toutes images utilisent `next/image`
- [ ] Formats WebP générés automatiquement
- [ ] Lazy loading activé
- [ ] Test : Lighthouse → Performance > 90, Images optimisées

---

#### Ticket 8.2 : Lazy Loading Pages Lourdes
**Priorité** : 🟡 P2  
**Estimation** : **S** (2j)

**Objectif** :
Lazy load pages account/* et autres pages lourdes pour réduire bundle initial.

**Fichiers Impactés** :
- **Modifiés** :
  - `app/account/*` (dynamic imports)
  - Composants lourds (Recharts, PDFViewer)

**Critères d'Acceptation** :
- [ ] Account pages lazy-loaded (next/dynamic)
- [ ] Recharts importé dynamiquement
- [ ] Initial JS bundle < 200KB (gzip)
- [ ] Test : Network tab → Chunks séparés chargés à la demande

---

#### Ticket 8.3 : Audit Accessibilité (WCAG AA)
**Priorité** : 🟡 P2  
**Estimation** : **S** (3j)

**Objectif** :
Vérifier et corriger issues accessibilité (contraste, aria-labels, navigation clavier).

**Fichiers Impactés** :
- **Modifiés** :
  - Composants ui-baclib/* (aria-labels, focus management)
  - globals.css (vérif contrastes WCAG AA)

**Dépendances** :
- axe DevTools, WAVE

**Critères d'Acceptation** :
- [ ] Contraste texte/background > 4.5:1 (WCAG AA)
- [ ] Tous boutons/icônes ont aria-labels
- [ ] Navigation clavier complète (tab order logique)
- [ ] Focus visible sur tous éléments interactifs
- [ ] Screen reader compatible (NVDA test)
- [ ] axe DevTools: 0 erreur critique
- [ ] Test : Navigation complète au clavier → Tous éléments accessibles

---

### EPIC 9 : Branding & Emergent Cleanup

#### Ticket 9.1 : Suppression Empreinte emergent.sh
**Priorité** : 🟡 P2  
**Estimation** : **XS** (<1j)

**Objectif** :
Supprimer dossier `.emergent/` et toute trace emergent.sh.

**Fichiers Impactés** :
- **Supprimés** :
  - `.emergent/emergent.yml`
  - `.emergent/summary.txt`
  - `.emergent/` (dossier complet)
- **Modifiés** :
  - `.gitignore` (ajouter `.emergent/` si absent)

**Dépendances** :
- Aucune

**Critères d'Acceptation** :
- [ ] Dossier `.emergent/` supprimé
- [ ] `.gitignore` contient `.emergent/`
- [ ] Aucune mention "emergent" dans le code (grep -r "emergent" .)
- [ ] Commit: "chore: remove emergent.sh footprint"
- [ ] Test : `find . -name "*.emergent*"` → Aucun résultat

---

#### Ticket 9.2 : Variables d'Environnement Documentation
**Priorité** : 🟡 P2  
**Estimation** : **XS** (<1j)

**Objectif** :
Créer `.env.example` avec toutes variables requises.

**Fichiers Impactés** :
- **Nouveaux** :
  - `.env.example`
  - `README.md` (section Setup)

**Critères d'Acceptation** :
- [ ] `.env.example` liste :
  - MONGO_URL
  - DB_NAME
  - CORS_ORIGINS
  - JWT_SECRET
  - EMAIL_API_KEY (Resend/Sendgrid)
  - PAYMENT_GATEWAY_KEY (CIB/Satim/Chargily)
  - PAYMENT_GATEWAY_SECRET
  - AWS_S3_BUCKET (si S3)
  - AWS_ACCESS_KEY_ID
  - AWS_SECRET_ACCESS_KEY
- [ ] README.md: section "Environment Setup"
- [ ] Test : Clone repo → Copy .env.example → Remplir → `npm run dev` → Aucune erreur env manquante

---

## Ordre d'Exécution Recommandé

### Phase 1 : Backend Foundation (Semaines 1-4)
1. **Ticket 1.1** : Auth JWT (M - 5j) 🔴
2. **Ticket 2.1** : Collections MongoDB (M - 4j) 🔴
3. **Ticket 1.2** : Vérification Email (S - 3j) 🔴
4. **Ticket 1.3** : Rate Limiting (S - 2j) 🔴

**Livrable Sprint 1** : Auth fonctionnelle + DB structurée

---

### Phase 2 : API & Business Logic (Semaines 4-7)
5. **Ticket 2.2** : API Bibliothèque (M - 5j) 🔴
6. **Ticket 2.3** : API Packs (S - 3j) 🔴
7. **Ticket 2.4** : API Cours (S - 3j) 🔴
8. **Ticket 4.1** : Email Transactionnel (M - 4j) 🔴
9. **Ticket 5.1** : Storage PDF (M - 5j) 🔴

**Livrable Sprint 2** : Toutes API CRUD + Emails

---

### Phase 3 : Paiement Critical Path (Semaines 7-10)
10. **Ticket 3.1** : Intégration Paiement (L - 10j) 🔴
11. **Ticket 3.2** : Guards Premium (M - 4j) 🔴

**Livrable Sprint 3** : Paiement fonctionnel + Accès premium protégé → **MVP FULLSTACK READY**

---

### Phase 4 : Production Readiness (Semaines 10-12)
12. **Ticket 5.2** : Watermarking PDF (M - 5j) 🟠
13. **Ticket 6.1** : Refactor Hardcode (S - 2j) 🟠
14. **Ticket 6.2** : Server Components (S - 3j) 🟠
15. **Ticket 6.3** : Tests Unitaires (M - 5j) 🟠
16. **Ticket 7.1** : Forgot Password (S - 3j) 🟠
17. **Ticket 7.2** : Favoris (S - 3j) 🟠
18. **Ticket 6.4** : Swagger Docs (S - 2j) 🟠

**Livrable Sprint 4** : Production-ready avec tests

---

### Phase 5 : Polish & Optimisations (Post-MVP)
19. **Ticket 8.1** : Images Optimization (S - 1j) 🟡
20. **Ticket 8.2** : Lazy Loading (S - 2j) 🟡
21. **Ticket 8.3** : Accessibilité (S - 3j) 🟡
22. **Ticket 9.1** : Cleanup emergent (XS - 1j) 🟡
23. **Ticket 9.2** : Env Docs (XS - 1j) 🟡

---

## Estimation Globale

| Phase | Durée | Effort (dev⋅jours) |
|-------|-------|-------------------|
| **Phase 1** : Backend Foundation | 2 semaines | 14j |
| **Phase 2** : API & Business Logic | 3 semaines | 20j |
| **Phase 3** : Paiement Critical | 3 semaines | 14j |
| **Phase 4** : Production Ready | 2 semaines | 18j |
| **Phase 5** : Polish (optionnel) | 1 semaine | 7j |
| **TOTAL MVP (P0+P1)** | **10 semaines** | **66 jours⋅dev** |
| **TOTAL Complet (P0+P1+P2)** | **11 semaines** | **73 jours⋅dev** |

**Ressources** : 1-2 devs fullstack (Next.js + MongoDB + Intégration paiement)

---

## Risques & Dépendances Externes

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| **Intégration paiement complexe** | Haute | Critique | Commencer tôt Ticket 3.1, tester en sandbox |
| **Watermarking PDF performance** | Moyenne | Moyen | Implémenter cache, générer async |
| **Gateway algérienne instable** | Moyenne | Critique | Prévoir fallback (Stripe international) |
| **Rate limiting bypass** | Faible | Élevé | Tests sécurité + pentesting post-MVP |
| **MongoDB scaling** | Faible | Moyen | Indexes optimisés dès Ticket 2.1 |

---

## Conclusion Plan de Travail

✅ **Faisabilité confirmée** : Le frontend est excellent, le backend est une "page blanche" bien structurée.  
🎯 **MVP FULLSTACK** : Atteignable en **10 semaines** (Phases 1-4) avec 2 devs.  
🚀 **Production-Ready** : 11-12 semaines avec polish complet.  
⚠️ **Point Critique** : Intégration paiement algérienne (CIB/Satim/Chargily) — démarrer tests sandbox ASAP.

**Next Steps** :
1. Valider ce plan avec équipe
2. Configurer environnements (dev, staging, prod)
3. Ouvrir comptes marchands gateway paiement
4. Démarrer Ticket 1.1 (Auth JWT) immédiatement
