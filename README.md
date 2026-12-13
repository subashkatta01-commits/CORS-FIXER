# Base44 App

A TanStack Start + React + Tailwind CSS application for CORS fixing and debugging.

## Features

- File-based routing with TanStack Router
- Server-side rendering with TanStack Start
- Tailwind CSS with shadcn/ui components
- Base44 backend integration (auth, entities, integrations)
- Cloudflare Workers deployment support
- AI assistant with TanStack AI

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Project Structure

```
src/
  routes/       - TanStack Start file-based routes
  lib/          - Utilities, server functions, auth
  components/   - React components (shadcn/ui + custom)
  api/          - API client configuration
  router.jsx    - Router configuration
  start.js      - App entry point
  server.js     - SSR server entry point
```

## Base44 Backend

Authentication and data access use `globalThis.__B44_DB__`, provided by the Base44 platform.

## License

MIT
