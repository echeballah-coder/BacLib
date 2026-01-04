# BacLib V1 — Plateforme Éducative 3AS

Plateforme éducative pour lycéens algériens (3AS) : bibliothèque gratuite, packs premium et cours de soutien scolaire.

## 🏗️ Architecture Monorepo

```
BacLib/
├── backend/         Backend API (Node.js + MongoDB)
├── frontend/        Frontend Next.js (App Router + Tailwind)
├── shared/          Code partagé (utils, types, constants)
├── docs/            Documentation technique et audits
├── .gitignore       Exclusions Git
└── README.md        Ce fichier
```

## 🚀 Quick Start

### Prérequis

- Node.js 18+
- MongoDB (local ou MongoDB Atlas)
- Yarn (recommandé) ou npm

### Installation

```bash
git clone https://github.com/echeballah-coder/BacLib
cd BacLib

# Installation frontend
cd frontend
npm install

# Installation backend (à venir)
cd ../backend
npm install
```

### Configuration

#### Frontend
1. Copier `.env.example` → `.env.local` dans `/frontend`
2. Configurer les variables (MONGO_URL, JWT_SECRET, etc.)
3. Démarrer : `npm run dev` (http://localhost:3000)

#### Backend
Voir `/backend/README.md` (à venir)

## 📚 Documentation

- [Inventaire Technique](./docs/1_inventaire_technique.md)
- [Audit Qualité & Risques](./docs/2_audit_qualite_risques.md)
- [Matrice de Conformité](./docs/3_matrice_conformite.md)
- [Plan de Travail FULLSTACK](./docs/4_plan_travail_fullstack.md)
- [Recommandations Immédiates](./docs/5_recommandations_immediates.md)

## 🔒 Sécurité

- Auth JWT avec cookies httpOnly
- Validation Zod côté serveur
- Rate limiting sur endpoints sensibles
- CORS restrictif en production

## 📄 Licence

Propriétaire — BacLib Inc. 2026
