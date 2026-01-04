# 🗺️ ROADMAP BACLIB V1 FULLSTACK — Reference Projet

**Version** : 1.0.0  
**Date création** : 2026-01-04  
**Repository** : https://github.com/echeballah-coder/BacLib  
**Durée estimée** : 10-12 semaines (50-60 jours⋅dev)

---

## 📊 Vue d'Ensemble

### Objectif Principal
Transformer BacLib de **frontend-only mockée** vers **V1 FULLSTACK production-ready**, en conservant 100% l'UI/UX existante et en implémentant un backend sécurisé, scalable et conforme aux spécifications (PDFs R10-R15).

### Score Conformité Actuel
- **Frontend** : 96% ✅ (UI/UX SaaS professionnel complet)
- **Backend** : 5% ⚠️ (structure préparée uniquement)
- **Global** : 54%

### Cible V1 FULLSTACK
- **Frontend** : 96% → 98% (optimisations SSR, lazy loading)
- **Backend** : 5% → 95% (auth, API, paiement, guards, email)
- **Global** : 54% → 96%

---

## 🎯 Milestones Critiques

```mermaid
gantt
    title BacLib V1 FULLSTACK - Timeline
    dateFormat  YYYY-MM-DD
    
    section PHASE 0
    Cleanup & Env Setup           :done, p0, 2026-01-04, 1d
    
    section PHASE 1
    Database Foundation            :active, p1, 2026-01-05, 4d
    
    section PHASE 2
    Authentication                 :p2, after p1, 7d
    
    section PHASE 3
    Email Verification             :p3, after p2, 3d
    
    section PHASE 4
    Security Minimal               :p4, after p3, 2d
    
    section PHASE 5
    APIs Lecture                   :p5, after p4, 9d
    
    section PHASE 6
    Payment Infrastructure         :crit, p6, after p5, 10d
    
    section PHASE 7
    Premium Guards                 :crit, p7, after p6, 4d
    
    section PHASE 8
    Post-Payment Logic             :p8, after p7, 3d
    
    section MILESTONES
    MVP Backend Ready              :milestone, m1, after p4, 0d
    APIs Complete                  :milestone, m2, after p5, 0d
    Payment Integrated             :milestone, m3, after p6, 0d
    V1 FULLSTACK Ready             :milestone, m4, after p8, 0d
```

| Milestone | Date Cible | Critères | Éléments Livrables |
|-----------|-----------|----------|-------------------|
| **M0 - Monorepo Ready** | ✅ 04/01/2026 | Structure + Git + GitHub | Repo propre, docs, cleanup emergent |
| **M1 - Backend Foundation** | 08/01/2026 | DB + Seed + Collections | MongoDB opérationnel avec données |
| **M2 - Auth Secure** | 17/01/2026 | JWT + Middleware + Email Verify | Login/Register fonctionnel, /account protégé |
| **M3 - APIs Complete** | 29/01/2026 | Filières, Matières, Ressources, Packs, Cours | Frontend dynamique (exit hardcode) |
| **M4 - Payment Ready** | 10/02/2026 | Checkout + Webhook + Verify | Simulation paiement local OK |
| **M5 - V1 FULLSTACK** | 14/02/2026 | Guards + Post-payment + Tests | Production-ready (P0+P1 complets) |

---

## 📋 PHASES DÉTAILLÉES

## ✅ PHASE 0 — Cleanup & Environment Setup

**Status** : ✅ **COMPLÉTÉE** (04/01/2026)  
**Durée** : 1 jour  
**Priorité** : 🔴 P0 BLOQUANT

### Tickets

#### T0.1 : Suppression Empreinte emergent.sh ✅
- **Status** : DONE
- **Fichiers** : `.emergent/` (supprimé), `.gitignore` (modifié)
- **Commit** : Inclus dans `[INIT] Monorepo Structure`
- **Validation** : `grep -r "emergent"` → 0 occurrence

#### T0.2 : Rebrand package.json ✅
- **Status** : DONE
- **Fichiers** : `frontend/package.json`
- **Changements** :
  - `name`: "baclib"
  - `version`: "1.0.0"
  - `description`: "Plateforme éducative pour lycéens algériens (3AS)"
  - `author`: "BacLib Inc."
- **Commit** : Inclus dans `[INIT] Monorepo Structure`

#### T0.3 : Variables d'Environnement ✅
- **Status** : DONE
- **Fichiers créés** : `.env.example` (frontend + backend), `.env.local`
- **Variables obligatoires** : MONGO_URL, DB_NAME, JWT_SECRET, CORS_ORIGINS
- **Documentation** : README.md (section Setup)

#### T0.4 : Sécuriser CORS ✅
- **Status** : DONE
- **Fichiers** : `frontend/next.config.js`
- **Changements** :
  - CORS `*` interdit en production
  - `CORS_ORIGINS` obligatoire si NODE_ENV !== 'development'
  - Fallback localhost uniquement en dev
- **Commit** : Inclus dans `[INIT] Monorepo Structure`

### Definition of Done (DoD) PHASE 0
- [x] Dossier `.emergent/` supprimé
- [x] `.gitignore` contient `.emergent/`
- [x] `package.json` rebranded (name, description, author)
- [x] `.env.example` créé et documenté
- [x] `.env.local` créé pour développement
- [x] CORS sécurisé (erreur si `*` en prod)
- [x] README.md complet avec Quick Start
- [x] Monorepo structuré (backend/frontend/shared/docs)
- [x] Git initialisé + push GitHub réussi

---

## 🔄 PHASE 1 — Database Foundation

**Status** : 🟡 EN COURS  
**Durée estimée** : 4 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-1-database-foundation`

### Objectif
Créer la fondation MongoDB avec connexion, collections, et script de seed pour peupler la base avec données initiales (filières, matières, packs, cours, ressources).

### Pré-requis
- MongoDB installé (local ou Atlas configuré)
- Variables `MONGO_URL` et `DB_NAME` dans `.env.local`

### Tickets

#### T1.1 : Connexion MongoDB (`lib/db.js`)
- **Status** : ✅ DONE
- **Fichiers** : `shared/lib/db.js` (créé)
- **Fonctionnalités** :
  - Connexion avec pooling (maxPoolSize: 10, minPoolSize: 5)
  - Gestion erreurs et reconnexion
  - Fonction `getDb()` + `closeDb()`
  - Enum `Collections` centralisé
- **Test manuel** :
  ```javascript
  // Test connection
  const { getDb } = require('./shared/lib/db');
  getDb().then(() => console.log('Connected')).catch(console.error);
  ```

#### T1.2 : Définition Collections MongoDB
- **Status** : 🔄 TODO
- **Collections à créer** (10) :
  1. `users` — Utilisateurs (élèves, profs)
  2. `filieres` — 6 filières 3AS
  3. `matieres` — Matières par filière
  4. `ressources` — Cours, fiches, exercices, annales
  5. `packs` — 3 packs premium
  6. `courses` — Cours de soutien
  7. `pack_purchases` — Achats packs élèves
  8. `course_enrollments` — Inscriptions cours
  9. `favorites` — Favoris élèves
  10. `payments` — Transactions paiement
  11. `email_verifications` — Tokens vérification email

- **Fichiers** : `backend/models/schemas.js` (à créer)
- **Schémas** (structure indicative) :
  ```javascript
  // users
  {
    _id: ObjectId,
    email: String (unique),
    password_hash: String,
    firstName: String,
    lastName: String,
    phone: String,
    role: 'student' | 'teacher',
    emailVerified: Boolean,
    createdAt: Date
  }
  
  // filieres
  {
    _id: ObjectId,
    slug: String (unique),
    label: String,
    description: String,
    order: Number
  }
  
  // packs
  {
    _id: ObjectId,
    name: String,
    slug: String,
    price: Number,
    duration: Number, // mois
    features: Array<String>,
    isPopular: Boolean,
    expiresAt: Date // 31/07/2026
  }
  ```

#### T1.3 : Script Seed (`backend/scripts/seed.js`)
- **Status** : 🔄 TODO
- **Fichier** : `backend/scripts/seed.js` (créer)
- **Commande** : `npm run seed` (déjà dans package.json)
- **Fonctionnalités** :
  - Connexion MongoDB
  - Suppression données existantes (mode fresh)
  - Insertion données initiales
  - Logs progression (console.log avec emojis)
  - Gestion erreurs

- **Code squelette** :
  ```javascript
  import { getDb, Collections, closeDb } from '../../shared/lib/db.js';
  
  async function seed() {
    console.log('🌱 Démarrage seed database...');
    
    const db = await getDb();
    
    // Clear existing data
    await db.collection(Collections.FILIERES).deleteMany({});
    console.log('✅ Collections nettoyées');
    
    // Insert filieres
    const filieres = [ /* ... */ ];
    await db.collection(Collections.FILIERES).insertMany(filieres);
    console.log(`✅ ${filieres.length} filières insérées`);
    
    // Insert matieres, packs, courses, ressources...
    
    console.log('🎉 Seed terminé avec succès');
    await closeDb();
  }
  
  seed().catch(console.error);
  ```

#### T1.4 : Données Initiales (Seed Data)
- **Status** : 🔄 TODO
- **À insérer** :

**Filières** (6) :
1. Sciences Expérimentales (slug: `sciences-exp`)
2. Mathématiques (slug: `maths`)
3. Sciences et Technologies (slug: `sciences-tech`)
4. Gestion et Économie (slug: `gestion-eco`)
5. Lettres et Philosophie (slug: `lettres-philo`)
6. Langues Étrangères (slug: `langues`)

**Matières** (par filière, ~5-7 matières chacune) :
- Sciences Exp : Maths, Physique, Sciences Naturelles, Chimie, Arabe, Français, Anglais
- Maths : Maths, Physique, Sciences, Arabe, Français, Anglais, Philosophie
- etc.

**Packs** (3) :
1. Pack Global (4900 DA, 12 mois, toutes filières)
2. Pack Intensif (3500 DA, 6 mois, 1 filière)
3. Dernière Ligne Droite (1900 DA, 3 mois, révisions)

**Cours de soutien** (5-10 exemples) :
- Titre, matière, filière, prof, date, prix, places, format (présentiel/en ligne)

**Ressources** (20+ exemples) :
- Cours, fiches, exercices, annales (avec isPremium: true/false)

### Definition of Done (DoD) PHASE 1
- [ ] `shared/lib/db.js` : connexion MongoDB opérationnelle
- [ ] `backend/models/schemas.js` : schémas de 10+ collections définis
- [ ] `backend/scripts/seed.js` : script complet et fonctionnel
- [ ] `npm run seed` : peuple DB avec succès
- [ ] MongoDB Compass : vérification visuelle (6 filières, 3 packs, matières, etc.)
- [ ] Collections ont les indexes appropriés (email unique, etc.)
- [ ] README.md backend : section "Seed Database" documentée
- [ ] Git commit : `[PHASE 1] Database Foundation Complete`
- [ ] Git push : branche `phase-1-database-foundation` → merge main

### Tests Manuels PHASE 1
```bash
# 1. Installer dependencies backend
cd backend
npm install

# 2. Configurer .env.local
cp .env.example .env.local
# Remplir MONGO_URL, DB_NAME

# 3. Lancer MongoDB (si local)
mongod

# 4. Exécuter seed
npm run seed

# 5. Vérifier avec Mongo Compass
# - Ouvrir Compass → se connecter
# - Database: baclib_dev
# - Collections: filieres (6), packs (3), matieres (30+), etc.
# - Spot check: lire 1 filière, 1 pack
```

### Dépendances
- **Bloque** : PHASE 2 (auth nécessite `users` collection)
- **Bloque** : PHASE 5 (APIs nécessitent données)

---

## 🔐 PHASE 2 — Authentication

**Status** : ⏳ À FAIRE  
**Durée estimée** : 7 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-2-authentication`

### Objectif
Implémenter authentification JWT complète avec register, login, logout, et protection routes `/account/*`.

### Pré-requis
- PHASE 1 terminée (collection `users` existe)
- Variables `JWT_SECRET` dans `.env.local`

### Tickets

#### T2.1 : Installer Dependencies
- **Status** : ⏳ TODO
- **Commande** :
  ```bash
  cd backend
  npm install bcryptjs jsonwebtoken cookie
  ```
- **Dependencies** :
  - `bcryptjs`: ^2.4.3 (hash passwords)
  - `jsonwebtoken`: ^9.0.2 (JWT tokens)
  - `cookie`: ^0.6.0 (parse cookies)

#### T2.2 : Endpoints Auth API
- **Status** : ⏳ TODO
- **Fichiers à créer** :
  - `frontend/app/api/auth/register/route.js`
  - `frontend/app/api/auth/login/route.js`
  - `frontend/app/api/auth/logout/route.js`
  - `frontend/app/api/auth/me/route.js`
  - `backend/lib/auth.js` (helpers JWT)

**API Specs** :

**POST `/api/auth/register`**
```javascript
// Request
{
  email: "eleve@example.com",
  password: "securepass123",
  firstName: "Prénom",
  lastName: "Nom",
  phone: "+213XXXXXXXXX"
}

// Response 201
{
  success: true,
  user: {
    id: "...",
    email: "...",
    firstName: "...",
    role: "student"
  },
  token: "jwt_token_here"
}

// Cookie httpOnly
Set-Cookie: auth_token=jwt_token; HttpOnly; Secure; SameSite=Strict
```

**POST `/api/auth/login`**
```javascript
// Request
{
  email: "eleve@example.com",
  password: "securepass123"
}

// Response 200
{
  success: true,
  user: { id, email, firstName, role },
  token: "jwt_token"
}

// Cookie httpOnly (same as register)
```

**POST `/api/auth/logout`**
```javascript
// Response 200
{
  success: true
}

// Cookie cleared
Set-Cookie: auth_token=; Max-Age=0
```

**GET `/api/auth/me`**
```javascript
// Request (avec cookie auth_token)

// Response 200
{
  success: true,
  user: {
    id, email, firstName, lastName, phone, role, emailVerified
  }
}

// Response 401 (non auth)
{
  success: false,
  error: "Non authentifié"
}
```

#### T2.3 : Middleware Next.js (Protection Routes)
- **Status** : ⏳ TODO
- **Fichier** : `frontend/middleware.js` (créer à la racine frontend)
- **Fonctionnalités** :
  - Intercepter requêtes vers `/account/*`
  - Vérifier cookie `auth_token`
  - Décoder JWT (vérifier signature + expiration)
  - Si invalide/absent → redirect `/login`
  - Si valide → laisser passer

**Code squelette** :
```javascript
// frontend/middleware.js
import { NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';

export function middleware(request) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname } = request.nextUrl;
  
  // Protéger /account/*
  if (pathname.startsWith('/account')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    try {
      verify(token, process.env.JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/account/:path*',
};
```

#### T2.4 : Brancher Frontend Login/Register
- **Status** : ⏳ TODO
- **Fichiers à modifier** :
  - `frontend/app/login/page.js` (remplacer mock setTimeout)
  - `frontend/app/register/page.js` (remplacer mock setTimeout)

**Changements** :
```javascript
// Avant (mock)
await new Promise(resolve => setTimeout(resolve, 1500));
router.push('/account/dashboard');

// Après (API réelle)
const res = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
const data = await res.json();

if (data.success) {
  router.push('/account/dashboard');
} else {
  setGlobalError(data.error);
}
```

### Definition of Done (DoD) PHASE 2
- [ ] Dependencies installées (bcryptjs, jsonwebtoken)
- [ ] 4 endpoints auth créés et fonctionnels
- [ ] `backend/lib/auth.js` : helpers (generateToken, verifyToken, hashPassword, comparePassword)
- [ ] Middleware Next.js protège `/account/*`
- [ ] Pages login/register appellent API réelles
- [ ] Cookie httpOnly `auth_token` créé au login
- [ ] Test manuel :
  - Register → User créé en DB → JWT cookie → Redirect dashboard
  - Login → JWT cookie → Dashboard accessible
  - Logout → Cookie cleared → /account redirect login
  - Accès /account sans cookie → Redirect login

### Tests Manuels PHASE 2
```bash
# 1. Register
# - Aller sur /register
# - Remplir formulaire (email, password, etc.)
# - Clic "CRÉER UN COMPTE"
# - Vérifier: redirect /verify-email (PHASE 3) ou /account/dashboard
# - DevTools: Application → Cookies → auth_token présent

# 2. Login
# - Aller sur /login
# - Email/password du user créé
# - Clic "SE CONNECTER"
# - Vérifier: redirect /account/dashboard

# 3. Session persistence
# - Refresh page /account/dashboard
# - Vérifier: toujours connecté (pas de redirect login)

# 4. Logout
# - Clic bouton logout (à ajouter dans header)
# - Vérifier: redirect /login
# - DevTools: cookie auth_token supprimé

# 5. Protection route
# - Supprimer cookie auth_token manuellement
# - Naviguer vers /account/dashboard
# - Vérifier: redirect automatique /login
```

### Dépendances
- **Requis** : PHASE 1 (collection users)
- **Bloque** : PHASE 3 (email verification nécessite auth)
- **Bloque** : PHASE 5-8 (APIs nécessitent auth pour `/users/me/*`)

---

## 📧 PHASE 3 — Email Verification

**Status** : ⏳ À FAIRE  
**Durée estimée** : 3 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-3-email-verification`

### Objectif
Implémenter système de vérification email (token + lien + blocage compte non vérifié).

### Pré-requis
- PHASE 2 terminée (auth fonctionne)
- Service email configuré (Resend ou Sendgrid) **OU** simulation console.log pour dev

### Tickets

#### T3.1 : Collection email_verifications
- **Status** : ⏳ TODO
- **Ajout au seed** : `backend/scripts/seed.js`
- **Schéma** :
  ```javascript
  {
    _id: ObjectId,
    userId: ObjectId (ref users),
    token: String (unique, UUID),
    expiresAt: Date (createdAt + 24h),
    createdAt: Date
  }
  ```

#### T3.2 : Endpoints Verification
- **Status** : ⏳ TODO
- **Fichiers** :
  - `frontend/app/api/auth/send-verification/route.js`
  - `frontend/app/api/auth/verify-email/route.js`
- **Optionnel** : `backend/lib/email.js` (wrapper Resend/Sendgrid)

**POST `/api/auth/send-verification`**
```javascript
// Request (auth requis via cookie)
{}

// Logic:
// 1. Get userId from JWT
// 2. Create token (UUID)
// 3. Insert email_verifications (24h expiry)
// 4. Send email with link: /verify-email?token=XXX
// 5. Response

// Response 200
{
  success: true,
  message: "Email de vérification envoyé"
}
```

**POST `/api/auth/verify-email`**
```javascript
// Request
{
  token: "uuid-token-from-email-link"
}

// Logic:
// 1. Find email_verifications where token=token AND expiresAt > now
// 2. If not found → error "Token invalide ou expiré"
// 3. Update users.emailVerified = true
// 4. Delete email_verifications (token consumed)
// 5. Response

// Response 200
{
  success: true,
  message: "Email vérifié avec succès"
}
```

#### T3.3 : Brancher Page `/verify-email`
- **Status** : ⏳ TODO
- **Fichier** : `frontend/app/verify-email/page.js` (existe déjà, modifier)
- **Changements** :
  - Lire query param `?token=XXX`
  - Appeler `POST /api/auth/verify-email` avec token
  - Afficher succès ou erreur
  - Bouton "Renvoyer email" → appelle `/api/auth/send-verification`

#### T3.4 : Middleware Blocage emailVerified=false
- **Status** : ⏳ TODO
- **Fichier** : `frontend/middleware.js` (modifier)
- **Logic** :
  - Décoder JWT → extraire userId
  - Fetch user en DB (ou inclure emailVerified dans JWT payload)
  - Si `emailVerified === false` ET route !== `/verify-email`
    → Redirect `/verify-email`

### Definition of Done (DoD) PHASE 3
- [ ] Collection `email_verifications` créée et seedée
- [ ] Endpoint `POST /api/auth/send-verification` fonctionnel
- [ ] Endpoint `POST /api/auth/verify-email` fonctionnel
- [ ] Page `/verify-email` branchée (affiche lien, bouton resend)
- [ ] Middleware bloque accès `/account/*` si email non vérifié
- [ ] Email envoyé (ou simulé en console.log) avec lien cliquable
- [ ] Test manuel complet :
  - Register → Email envoyé → Clic lien → Email vérifié → Accès dashboard

### Tests Manuels PHASE 3
```bash
# 1. Register sans send email (pour tester blocage)
# - Créer user avec emailVerified=false (modifier register temporairement)
# - Login → Redirect /verify-email (pas de dashboard)

# 2. Resend email
# - Sur /verify-email, clic "Renvoyer l'email"
# - Vérifier console.log : URL avec token
# - Copier token

# 3. Verify email
# - Naviguer /verify-email?token=COPIED_TOKEN
# - Vérifier: message "Email vérifié"
# - Refresh → Accès dashboard (pas de redirect verify-email)

# 4. Token expiré
# - Créer token avec expiresAt = Date.now() - 1h
# - Naviguer /verify-email?token=EXPIRED_TOKEN
# - Vérifier: message "Token expiré"
```

### Dépendances
- **Requis** : PHASE 2 (auth JWT)
- **Bloque** : Production deployment (account créés doivent être vérifié emails réels)

---

## 🔒 PHASE 4 — Sécurité Minimale

**Status** : ⏳ À FAIRE  
**Durée estimée** : 2 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-4-security-hardening`

### Objectif
Ajouter validation Zod, rate limiting, et CORS restrictif pour sécuriser l'application.

### Tickets

#### T4.1 : Validation Zod Serveur
- **Status** : ⏳ TODO
- **Fichiers** :
  - `backend/lib/validation.js` (créer)
  - Modifier tous endpoints auth pour valider avec Zod

**Schémas Zod** :
```javascript
// backend/lib/validation.js
import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Minimum 8 caractères'),
  firstName: z.string().min(2, 'Prénom requis'),
  lastName: z.string().min(2, 'Nom requis'),
  phone: z.string().regex(/^\+213[0-9]{9}$/, 'Téléphone invalide'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// Usage dans route
const body = await request.json();
const validated = registerSchema.parse(body); // throws if invalid
```

#### T4.2 : Rate Limiting
- **Status** : ⏳ TODO
- **Fichiers** :
  - `backend/lib/rateLimit.js` (créer)
  - Appliquer sur endpoints auth

**Implementation** (simple in-memory) :
```javascript
// backend/lib/rateLimit.js
const limiter = new Map();

export function rateLimit(ip, maxRequests, windowMs) {
  const key = ip;
  const now = Date.now();
  const record = limiter.get(key) || { count: 0, resetAt: now + windowMs };
  
  if (now > record.resetAt) {
    record.count = 0;
    record.resetAt = now + windowMs;
  }
  
  record.count++;
  limiter.set(key, record);
  
  if (record.count > maxRequests) {
    throw new Error('Too many requests');
  }
}

// Usage
rateLimit(request.ip, 5, 10 * 60 * 1000); // 5 req/10min
```

**Limites** :
- `/api/auth/login` : 5 tentatives / 10 min / IP
- `/api/auth/register` : 3 tentatives / 1 heure / IP

#### T4.3 : CORS Restrictif (Prod)
- **Status** : ✅ DONE (PHASE 0)
- **Vérification** :
  - `next.config.js` exige `CORS_ORIGINS` en prod
  - Tester en local avec `NODE_ENV=production` → erreur si CORS_ORIGINS absent

### Definition of Done (DoD) PHASE 4
- [ ] Validation Zod sur tous endpoints auth
- [ ] Rate limiting actif (login 5/10min, register 3/1h)
- [ ] Erreurs 429 retournées si dépassement
- [ ] CORS vérifié (prod exige env var)
- [ ] Tests manuels rate limiting

### Tests Manuels PHASE 4
```bash
# 1. Validation Zod
# - POST /api/auth/register avec email invalide
# - Vérifier: erreur 400 "Email invalide"

# 2. Rate limiting login
# - Faire 6 tentatives login échouées rapides
# - Vérifier: 6ème → erreur 429 "Too many requests"
# - Attendre 10 min → retry OK

# 3. CORS prod
# - Set NODE_ENV=production
# - Démarrer app sans CORS_ORIGINS env
# - Vérifier: erreur au démarrage
```

---

## 📚 PHASE 5 — APIs Lecture (CRUD Read-Only)

**Status** : ⏳ À FAIRE  
**Durée estimée** : 9 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-5-apis-crud-read`

### Objectifs
- Créer endpoints API pour lire filières, matières, ressources, packs, cours
- Remplacer données hardcodées frontend par fetch API dynamique
- Conserver 100% l'UI/UX existante

### Tickets

#### T5.1-5.6 : Endpoints API
*Voir 4_plan_travail_fullstack.md pour détails complets de chaque endpoint*

**Liste** :
- T5.1: GET `/api/filieres`
- T5.2: GET `/api/filieres/[id]/matieres`
- T5.3: GET `/api/ressources` (query: filiere, matiere, categorie)
- T5.4: GET `/api/ressources/[id]`
- T5.5: GET `/api/packs` + GET `/api/packs/[id]`
- T5.6: GET `/api/courses` + GET `/api/courses/[id]`

#### T5.7 : Brancher Frontend Dynamique
- **Status** : ⏳ TODO
- **Fichiers à modifier** :
  - `frontend/app/page.js` (fetch filières)
  - `frontend/app/packs/page.js` (fetch packs)
  - `frontend/app/courses/page.js` (fetch courses)
  - Toutes pages dynamiques [slug]

**Exemple changement** :
```javascript
// Avant (hardcoded)
const FILIERES = [
  { id: 'sciences-exp', label: 'Sciences Expérimentales' },
  // ...
];

// Après (API)
const [filieres, setFilieres] = useState([]);

useEffect(() => {
  fetch('/api/filieres')
    .then(res => res.json())
    .then(data => setFilieres(data));
}, []);
```

### Definition of Done (DoD) PHASE 5
- [ ] 7 endpoints API créés et fonctionnels
- [ ] Toutes pages frontend fetch API (exit hardcode)
- [ ] UI/UX identique (aucun changement visuel)
- [ ] Loading states affichés (LoadingState.jsx)
- [ ] Empty states gérés (EmptyState.jsx)
- [ ] Tests manuels : navigation complète homepage → filière → matière → ressource

---

## 💳 PHASE 6 — Paiement (Infrastructure)

**Status** : ⏳ À FAIRE  
**Durée estimée** : 10 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-6-payment-infrastructure`

### Objectif
Intégrer architecture paiement avec mode simulation local + prép gateway réelle (CIB/Satim/Chargily).

### Tickets
*Voir 4_plan_travail_fullstack.md tickets 3.1, 6.1, 6.2*

- T6.1: Collection `payments` DB
- T6.2: POST `/api/payments/create-checkout`
- T6.3: POST `/api/payments/webhook`
- T6.4: POST `/api/payments/verify`
- T6.5: Mode simulate local (env `PAYMENT_GATEWAY=simulate`)

### Definition of Done (DoD) PHASE 6
- [ ] Collection payments créée
- [ ] 3 endpoints paiement fonctionnels
- [ ] Mode simulate: acheter pack → payment PENDING → simulate success → SUCCEEDED
- [ ] PaymentDrawer branché (frontend)
- [ ] Test E2E: acheter Pack Global → simulation success → payment dans DB status=SUCCEEDED

---

## 🔐 PHASE 7 — Guards Premium

**Status** : ⏳ À FAIRE  
**Durée estimée** : 4 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-7-premium-guards`

### Objectif
Bloquer accès ressources premium si élève n'a pas acheté pack requis (guards serveur).

### Tickets
- T7.1: Marquer ressources `isPremium: true/false` dans seed
- T7.2: GET `/api/ressources/[id]/check-access`
- T7.3: Logic vérif pack_purchases
- T7.4: Frontend blocage UI (modal upgrade)

### Definition of Done (DoD) PHASE 7
- [ ] Ressources premium marquées en DB
- [ ] Endpoint check-access fonctionnel
- [ ] Test: user sans pack → clic annale premium → blocage modal "Acheter pack"
- [ ] Test: user avec pack → clic annale premium → PDF affiché

---

## ✅ PHASE 8 — Post-Paiement Logic

**Status** : ⏳ À FAIRE  
**Durée estimée** : 3 jours  
**Priorité** : 🔴 P0 BLOQUANT  
**Branche Git** : `phase-8-post-payment-logic`

### Objectif
Créer pack_purchases / course_enrollments après paiement réussi.

### Tickets
- T8.1: Webhook SUCCESS → create pack_purchases
- T8.2: GET `/api/users/me/packs`
- T8.3: GET `/api/users/me/courses`
- T8.4: Décrémenter places cours

### Definition of Done (DoD) PHASE 8
- [ ] Webhook success crée pack_purchase (expiresAt = 31/07/2026)
- [ ] Page /account/packs affiche packs possédés
- [ ] Page /account/courses affiche cours inscrits
- [ ] Places cours décrémentées après inscription

---

## 🧪 Workflow Git Professionnel

### Structure Branches

```
main (production-ready)
  ├── phase-1-database-foundation
  ├── phase-2-authentication
  ├── phase-3-email-verification
  ├── phase-4-security-hardening
  ├── phase-5-apis-crud-read
  ├── phase-6-payment-infrastructure
  ├── phase-7-premium-guards
  └── phase-8-post-payment-logic
```

### Cycle Par Phase

1. **Créer branche** :
   ```bash
   git checkout main
   git pull
   git checkout -b phase-X-nom-phase
   ```

2. **Implémenter tickets** (commits progressifs)

3. **Commit par ticket** (format strict) :
   ```bash
   git add .
   git commit -m "[PHASE X] Ticket X.Y: Titre

   ✅ Créé:
   - fichier1.js (description)
   - fichier2.js

   🧪 Testé:
   - Test manuel décrit
   - Résultat attendu obtenu

   📝 Notes:
   - Dépendance / limitation si applicable"
   ```

4. **Tests validation phase** :
   - Tous tickets DoD cochés
   - Tests manuels phase réussis

5. **Merge to main** :
   ```bash
   git checkout main
   git merge phase-X-nom-phase
   git tag -a vX.Y.Z -m "PHASE X Complete"
   git push origin main --tags
   ```

6. **Cleanup branche** (optionnel) :
   ```bash
   git branch -d phase-X-nom-phase
   ```

### Format Commits

**Structure** :
```
[PHASE X] Ticket X.Y: Titre court

✅ Créé/Modifié:
- Liste fichiers avec changements clés

🧪 Testé:
- Scénarios testés manuellement
- Résultats obtenus

📝 Notes: (optionnel)
- Dépendances
- Limitations
- Choix techniques
```

**Exemples** :
```
[PHASE 1] Ticket 1.3: Script Seed MongoDB

✅ Créé:
- backend/scripts/seed.js (insertion 6 filières, 3 packs)
- backend/models/schemas.js (schémas 10 collections)

🧪 Testé:
- npm run seed → 6 filières, 42 matières, 3 packs insérés
- Mongo Compass: vérification visuelle OK

📝 Notes:
- Mode fresh (deleteMany avant insert)
- Logs émojis pour visibilité
```

---

## 📊 Suivi de Progression

### Indicateurs Clés (KPIs)

| Métrique | Actuel | Cible V1 |
|----------|--------|----------|
| **Conformité Backend** | 5% | 95% |
| **Conformité Global** | 54% | 96% |
| **Phases Complétées** | 1/9 (PHASE 0) | 9/9 |
| **Tickets P0 Terminés** | 4/43 | 43/43 |
| **Collections MongoDB** | 0 | 10+ |
| **Endpoints API** | 0 | 20+ |
| **Tests Manuels Réussis** | - | 100% |
| **Git Commits** | 1 | 40-50 |

### Checklist Globale P0

```markdown
## PHASE 0 — Cleanup & Env
- [x] T0.1: Suppression emergent.sh
- [x] T0.2: Rebrand package.json
- [x] T0.3: Variables environnement
- [x] T0.4: Sécuriser CORS

## PHASE 1 — Database Foundation
- [x] T1.1: lib/db.js connexion
- [ ] T1.2: Définir collections
- [ ] T1.3: Script seed.js
- [ ] T1.4: Données initiales

## PHASE 2 — Auth
- [ ] T2.1: Install bcryptjs + JWT
- [ ] T2.2: Endpoints auth
- [ ] T2.3: Middleware protection
- [ ] T2.4: Brancher frontend

## PHASE 3 — Email Verify
- [ ] T3.1: Collection email_verifications
- [ ] T3.2: Endpoints send/verify
- [ ] T3.3: Page verify-email
- [ ] T3.4: Middleware blocage

## PHASE 4 — Security
- [ ] T4.1: Validation Zod
- [ ] T4.2: Rate limiting
- [ ] T4.3: CORS prod verify

## PHASE 5 — APIs CRUD
- [ ] T5.1: GET /api/filieres
- [ ] T5.2: GET /api/filieres/[id]/matieres
- [ ] T5.3: GET /api/ressources
- [ ] T5.4: GET /api/ressources/[id]
- [ ] T5.5: GET /api/packs
- [ ] T5.6: GET /api/courses
- [ ] T5.7: Brancher frontend

## PHASE 6 — Payment
- [ ] T6.1: Collection payments
- [ ] T6.2: POST create-checkout
- [ ] T6.3: POST webhook
- [ ] T6.4: POST verify
- [ ] T6.5: Mode simulate

## PHASE 7 — Guards Premium
- [ ] T7.1: Marquer isPremium
- [ ] T7.2: GET check-access
- [ ] T7.3: Logic vérif packs
- [ ] T7.4: Frontend blocage

## PHASE 8 — Post-Payment
- [ ] T8.1: Webhook → purchases
- [ ] T8.2: GET /users/me/packs
- [ ] T8.3: GET /users/me/courses
- [ ] T8.4: Décrémenter places

**Progression** : 4/43 tickets (9%)
```

---

## 🚨 Points d'Attention Critiques

### 🔴 Bloquants Absolus
1. **MongoDB** : Doit être installé et runnable avant PHASE 1
2. **JWT_SECRET** : Générer clé sécurisée (32+ chars aléatoires)
3. **CORS_ORIGINS** : Obligatoire en staging/prod (vérifier next.config.js)
4. **Email Service** : Resend/Sendgrid ou simulation console (PHASE 3)

### ⚠️ Dépendances Phase-à-Phase
- PHASE 2 → requis PHASE 1 (collection users)
- PHASE 3 → requis PHASE 2 (auth JWT)
- PHASE 5 → requis PHASE 1 (collections seeded)
- PHASE 6-8 → requis PHASE 2 (auth pour /users/me/*)
- PHASE 7 → requis PHASE 6 (payments pour vérif packs)

### 🎯 Validation Continue
- **Chaque ticket** : tests manuels obligatoires
- **Chaque phase** : DoD complète avant merge
- **Git** : commits atomiques (1 ticket = 1-2 commits max)

---

## 📅 Calendrier Suggéré (12 semaines)

| Semaine | Phase | Livrables | Validation |
|---------|-------|-----------|------------|
| **S1** | ✅ PHASE 0 + PHASE 1 | Monorepo + DB seeded | npm run seed OK |
| **S2-S3** | PHASE 2 | Auth complète | Login/register OK |
| **S3** | PHASE 3 | Email verify | Token verify OK |
| **S4** | PHASE 4 | Security | Rate limit test OK |
| **S5-S6** | PHASE 5 | APIs CRUD | Frontend dynamique OK |
| **S7-S8** | PHASE 6 | Payment | Simulate payment OK |
| **S9** | PHASE 7 | Guards Premium | Blocage premium OK |
| **S10** | PHASE 8 | Post-payment | Purchases créés OK |
| **S11** | Tests & Fixes | E2E tests | Tous flows OK |
| **S12** | Polish & Deploy | Prod ready | V1 deployed |

---

## 🎯 Objectif Final V1 FULLSTACK

### Fonctionnalités Livrées
✅ **Frontend** (96% → 98%) :
- Landing page SaaS
- 15 pages complètes
- UI/UX professionnel identique
- Optimisations SSR (Server Components)

✅ **Backend** (5% → 95%) :
- Auth JWT + Email verify
- 10+ collections MongoDB
- 20+ endpoints API
- Paiement simulé + architecture gateway
- Guards premium serveur
- Validation + Rate limiting

✅ **Documentation** :
- 5 rapports audit
- Roadmap (ce document)
- README par module
- Git history propre (40-50 commits)

### Critères Acceptance V1
- [ ] User peut register → verify email → login → dashboard
- [ ] User peut naviguer bibliothèque (filières → matières → ressources)
- [ ] User peut voir packs premium → simulate achat → pack attribué
- [ ] User avec pack peut accéder ressources premium
- [ ] User sans pack voit blocage + CTA upgrade
- [ ] User peut voir cours → simulate réservation → cours attribué
- [ ] Toutes données proviennent de MongoDB (0 hardcode)
- [ ] Routes /account/* protégées (auth + email verify)
- [ ] Rate limiting actif (login/register)
- [ ] CORS sécurisé (prod exige env var)

---

**Document vivant** — Mise à jour après chaque phase complétée  
**Dernière MàJ** : 2026-01-04 (PHASE 0 complétée)  
**Prochaine MàJ** : Après PHASE 1 (Database Foundation)
