# Suivi des absences des enseignants — IEF de Gossas

Application Next.js + React + TypeScript + Tailwind CSS connectée directement à Neon PostgreSQL, sans Prisma.

## Installation

```bash
npm install
cp .env.example .env
```

Renseignez `DATABASE_URL`, `AUTH_SECRET` et `NEXTAUTH_URL`.

```bash
npm run db:test
npm run db:init
npm run db:seed
npm run dev
```

Compte initial : admin@iegossas.sn / AdminGossas2026!

## Tests

```bash
npm run test
```

## Déploiement

Voir DEPLOYMENT.md.
