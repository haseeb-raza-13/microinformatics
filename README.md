# Microinformatics website

The learning and careers platform of Microinformatics (Pvt.) Limited, for microinformatics.org.
The build plan is in [docs/WEBSITE_PLAN.md](docs/WEBSITE_PLAN.md).

## Run it locally

Needs Node.js 22 or 24, and a MySQL 8 or MariaDB database.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in
3. `npm run db:generate`
4. `npm run db:deploy` creates the tables
5. `npm run db:seed` creates the first administrator and starter content
6. `npm run dev`, then open http://localhost:3000

## Checks

| Command | What it does |
|---|---|
| `npm test` | Unit tests |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Code style and common mistakes |
| `npm run test:smoke` | Full test of the built site with a local database; sends no email |
| `npm run build` | Production build (no database needed) |

## Database changes

Edit `prisma/schema.prisma`, then run `npm run db:migrate`. Commit the new folder in
`prisma/migrations`. The server applies it on the next deployment;
see [docs/DEPLOY.md](docs/DEPLOY.md).

## Rules

- Never commit `.env` files, passwords or keys.
- Publish only numbers, partners and people that the company has confirmed.
