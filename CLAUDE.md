# Base44 App

TanStack Start + React + Tailwind CSS application.

## Tech Stack

- React 19 with TanStack Start (SSR)
- TanStack Router (file-based routing)
- Tailwind CSS with shadcn/ui components
- Base44 backend integration
- Cloudflare Workers deployment

## File Conventions

- Routes: `src/routes/*.jsx` using `createFileRoute` from `@tanstack/react-router`
- Server functions: `src/lib/server-fns.js` using `createServerFn` from `@tanstack/react-start`
- UI components: `src/components/ui/*.jsx` following shadcn/ui patterns
- Auth: `src/lib/AuthContext.jsx` with Base44 auth integration

## Key Integrations

- Base44: `globalThis.__B44_DB__` for auth, entities, integrations
- TanStack AI: `@tanstack/ai-openai/compatible` for AI chat
- Cloudflare: `@cloudflare/vite-plugin` for Vite + Workers
