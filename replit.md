# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Stickven Landing Page (`artifacts/stickven`)
- **Type**: React + Vite (presentation-first, no backend)
- **Purpose**: Professional landing page for Stickven G F C.A., a Venezuelan self-adhesive label manufacturer
- **Preview Path**: `/`
- **Sections**: Hero, About, Products (BOPP/Special Materials/Ribbons), Markets, Competitive Advantages, Quote Form, Footer
- **Features**: Floating WhatsApp button, smooth scroll navigation, hover effects on product cards, responsive design
- **Language**: Spanish
- **Colors**: Deep corporate blue, white, metallic gray accents
- **Dependencies**: React, Tailwind CSS, Lucide React, Framer Motion, react-hook-form, Zod

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
