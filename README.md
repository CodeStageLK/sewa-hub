# SEWA HUB Marketing Website

Independent public marketing React, Vite and TypeScript application. This
repository contains the SEWA HUB product website and app overview only.
Customer and provider marketplace operations belong in the separate portal.

## Setup

Requires Node.js 22 and pnpm 10.

```powershell
pnpm install
Copy-Item .env.example .env
pnpm dev
```

Production builds use `VITE_API_BASE_URL` for the backend's versioned HTTP(S)
API. Local development uses Vite's same-origin `/api` proxy to the backend at
`http://localhost:3000`; set `VITE_API_PROXY_TARGET` to override that target.
Vite exposes `VITE_` variables to the browser, so never put secrets in them.
Set `VITE_PORTAL_URL` to the separate operational portal origin. The
development server uses port 5173.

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
- The English/Sinhala selector saves the language locally and passes it to the
  portal when following marketplace links or submitting a search.
- Marketplace lists, search, provider profiles and customer/provider accounts:
  `sri-lanka-service-marketplace-portal`
- Master data, user tracking and provider/administrative operations:
  `sri-lanka-service-marketplace-admin`
- Public product marketing and app overview: this repository
