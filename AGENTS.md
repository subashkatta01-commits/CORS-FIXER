# Base44 App

This is a Base44 application built with TanStack Start, React, and Tailwind CSS.

## Project Structure

- `src/routes/` - TanStack Start file-based routes
- `src/lib/` - Shared utilities and server functions
- `src/components/` - React components (shadcn/ui + custom)
- `src/api/` - API client configuration

## Key Files

- `package.json` - Dependencies and scripts
- `vite.config.js` - Vite configuration with TanStack Start and Base44 plugins
- `cloudflare.config.ts` - Cloudflare deployment configuration
- `wrangler.jsonc` - Wrangler configuration

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## Base44 Backend

The app uses `globalThis.__B44_DB__` for Base44 backend integration.
Authentication, entities, and integrations are accessed through this global.
