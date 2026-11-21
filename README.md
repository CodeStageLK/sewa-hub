# SERVE HUB Marketing Website

Independent public marketing React, Vite and TypeScript application. This
repository contains the SERVE HUB product website and app overview only.
Customer and provider marketplace operations belong in the separate portal.

## Setup

Requires Node.js 22 and pnpm 10.

```powershell
pnpm install
Copy-Item .env.example .env
pnpm dev
```

Set `VITE_API_BASE_URL` in `.env` to the backend's versioned HTTP(S) API base.
Vite exposes this variable to the browser; never put secrets in `VITE_` variables.
Set `VITE_PORTAL_URL` to the separate operational portal origin. The development
server uses port 5173.

## Commands

- `pnpm dev` — development server
- `pnpm build` — type-check and create production build
- `pnpm preview` — preview the production build
- `pnpm lint`, `pnpm typecheck`, `pnpm test` — independent checks

The app uses React Router, TanStack Query, Zustand, React Hook Form, Zod,
Tailwind CSS and shadcn/ui conventions. Features own their UI and data access.
The frontend does not access the database or import sibling project source.

## Application separation

- The light/dark mode control saves the choice in this application's browser
  storage.
- Marketplace lists, search, provider profiles and customer/provider accounts:
  `sri-lanka-service-marketplace-portal`
- Master data, user tracking and provider/administrative operations:
  `sri-lanka-service-marketplace-admin`
- Public product marketing and app overview: this repository
