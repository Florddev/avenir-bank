# 🏦 Banque AVENIR

Application bancaire moderne construite avec Clean Architecture.

## 📋 Prérequis

- Node.js >= 18
- pnpm >= 8
- PostgreSQL >= 14

## 🚀 Installation
```bash
# Installer les dépendances
pnpm install

# Copier le fichier d'environnement
cp .env.example .env

# Configurer la base de données (PostgreSQL)
# Modifier DATABASE_URL dans .env
```

## 🏗️ Architecture
```
avenir-bank/
├── apps/               # Applications déployables
│   ├── web-react/     # App cliente (React)
│   ├── web-vue/       # App admin (Vue)
│   └── api/           # Configuration déploiement APIs
│
├── packages/
│   ├── domain/        # Entités et Value Objects
│   ├── application/   # Use Cases et Ports
│   ├── infrastructure/# Adapters et Frameworks
│   ├── presentation/  # Composants UI partagés
│   └── shared/        # Utilitaires communs
│
└── tooling/           # Configuration partagée
```

## 💻 Développement
```bash
# Lancer tous les projets
pnpm dev

# Lancer un projet spécifique
pnpm dev:web-react      # App cliente
pnpm dev:web-vue        # App admin
pnpm dev:api:fastify    # API Fastify
pnpm dev:api:nest       # API NestJS
```

## 🧪 Tests
```bash
# Lancer tous les tests
pnpm test

# Linter
pnpm lint

# Type checking
pnpm type-check
```

## 📦 Build
```bash
# Build tous les projets
pnpm build

# Build projet spécifique
pnpm build:web-react
pnpm build:api:fastify
```

## 🏛️ Clean Architecture

Ce projet respecte les principes de Clean Architecture :

- **Domain** : Logique métier pure (entities, value objects)
- **Application** : Use cases et ports (interfaces)
- **Infrastructure** : Implémentations techniques (BDD, frameworks)
- **Presentation** : Interface utilisateur

### Règle de dépendance
```
Presentation → Infrastructure → Application → Domain
```

Le Domain ne dépend de rien, tout dépend de lui.

## 👥 Rôles utilisateurs

- **Client** : Gestion comptes, transferts, épargne, actions
- **Directeur** : Administration globale, gestion taux, actions
- **Conseiller** : Octroi crédits, messagerie clients

## 🔐 Sécurité

- Authentification JWT
- Mots de passe hashés (bcrypt)
- CORS configuré
- Guards de rôles

## 📚 Technologies

### Backend
- Fastify / NestJS
- PostgreSQL (Prisma)
- JWT
- TypeScript

### Frontend
- React (Vite)
- Vue 3 (Vite)
- Zustand / Pinia
- TypeScript

### Monorepo
- pnpm workspaces
- Turborepo
- TypeScript Project References

## 📝 License

MIT
