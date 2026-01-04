# Backend - BacLib V1

Backend API pour la plateforme BacLib (Node.js + MongoDB).

## 🏗️ Stack Technique

- **Runtime** : Node.js 18+
- **Framework** : Next.js API Routes (ou Express à venir)
- **Base de données** : MongoDB
- **Auth** : JWT (jsonwebtoken) + bcryptjs
- **Validation** : Zod
- **Email** : Resend / Sendgrid
- **Paiement** : CIB/Satim/Chargily (Algérie)

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Configuration

Copier `.env.example` → `.env.local` et remplir les variables.

### Développement

```bash
npm run dev
```

## 📁 Structure (à venir)

```
backend/
├── src/
│   ├── api/           Endpoints API
│   ├── models/        Schémas MongoDB
│   ├── middleware/    Auth, rate limiting, validation
│   ├── services/      Business logic
│   └── utils/         Utilitaires
├── scripts/           Scripts (seed DB, migrations)
├── tests/             Tests unitaires & intégration
└── package.json
```

## 🔑 Variables d'Environnement

Voir `.env.example`

## 📚 Documentation

Voir `/docs` à la racine du projet.
