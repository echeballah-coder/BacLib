# BacLib V1 FULLSTACK — P0 Implementation Checklist

## PHASE 0 — CLEANUP & ENV (P0)
- [x] T0.1: Supprimer `.emergent/` + .gitignore
- [x] T0.2: Rebrand package.json (name/description/author)
- [x] T0.3: Créer `.env.example` + `.env.local` + README setup
- [x] T0.4: Sécuriser CORS (obligatoire en prod/staging)

## PHASE 1 — DB FOUNDATION (P0)
- [ ] T1.1: Créer `lib/db.js` (connexion MongoDB)
- [ ] T1.2: Définir collections (10 collections)
- [ ] T1.3: Créer `scripts/seed.js` + npm run seed
- [ ] T1.4: Seed données (filières, matières, packs, cours, ressources)

## PHASE 2 — AUTH (P0)
- [ ] T2.1: Installer bcryptjs + jsonwebtoken
- [ ] T2.2: Endpoints auth (/register, /login, /logout, /me)
- [ ] T2.3: Middleware Next.js (protection /account/*)

## PHASE 3 — EMAIL VERIFICATION (P0)
- [ ] T3.1: Collection email_verifications
- [ ] T3.2: Endpoints send-verification + verify-email
- [ ] T3.3: Brancher page /verify-email
- [ ] T3.4: Middleware blocage si emailVerified=false

## PHASE 4 — SÉCURITÉ MINIMALE (P0)
- [ ] T4.1: Validation Zod serveur (auth + payments)
- [ ] T4.2: Rate limiting (login/register/payments)
- [ ] T4.3: CORS restrictif (staging/prod)

## PHASE 5 — APIs LECTURE (P0)
- [ ] T5.1: GET /api/filieres
- [ ] T5.2: GET /api/filieres/[id]/matieres
- [ ] T5.3: GET /api/ressources (filtres)
- [ ] T5.4: GET /api/ressources/[id]
- [ ] T5.5: GET /api/packs + GET /api/packs/[id]
- [ ] T5.6: GET /api/courses + GET /api/courses/[id]
- [ ] T5.7: Remplacer hardcoded data par fetch API

## PHASE 6 — PAIEMENT (P0)
- [ ] T6.1: Modèle payments DB
- [ ] T6.2: POST /api/payments/create-checkout
- [ ] T6.3: POST /api/payments/webhook
- [ ] T6.4: POST /api/payments/verify
- [ ] T6.5: Mode simulate payment local

## PHASE 7 — GUARDS PREMIUM (P0)
- [ ] T7.1: Marquer ressources isPremium en DB
- [ ] T7.2: GET /api/ressources/[id]/check-access
- [ ] T7.3: Logic vérif pack_purchases/enrollments
- [ ] T7.4: Intégration front (blocage UI)

## PHASE 8 — POST-PAIEMENT (P0)
- [ ] T8.1: Webhook SUCCESS → pack_purchases/course_enrollments
- [ ] T8.2: GET /api/users/me/packs
- [ ] T8.3: GET /api/users/me/courses
- [ ] T8.4: Décrément places cours

## FINAL
- [ ] Rapport R17 complet (execution_report.md)
- [ ] Tests manuels tous tickets P0
- [ ] Documentation limitations + next steps P1
