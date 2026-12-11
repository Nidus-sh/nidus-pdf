# Nidus Folio — Agent Notes

## Architecture & Stack
- **Umbrella brand:** Nidus (`nidus.sh`). This repo is the standalone **Nidus Folio** app (`folio.nidus.sh`).
- **Backend:** Uses its **own dedicated Convex project** (`packages/convex`)—never share `nidus-assets`'s Convex deployment so schemas, rate limits, and deploys stay independent.
- **File storage:** Store PDF binaries, rendered assets, and signed artifacts in **Cloudflare R2** (`nidus-pdf-files`), keeping only metadata, folders, annotations, and signing workflows in Convex.
- **Auth & Suite:** Shared identity, tenants, billing, and app entitlements live in the Nidus platform (`.nidus.sh` session / JWT). `nidus-pdf`'s Convex backend verifies the Nidus JWT rather than duplicating user accounts.
- **Clients:**
  - `apps/web` — TanStack Start + React 19 + Tailwind CSS v4 on Cloudflare Workers (`nidus-pdf`, local dev port `43124`)
  - `apps/desktop` — Standalone Electron app (own `package-lock.json`, excluded from `pnpm-workspace.yaml`)
  - `apps/mobile` — Expo 58 + Expo Router + `@expo/ui`
  - `packages/shared` — Shared types and Nidus suite metadata

## Commands
- `pnpm dev:web` — run web dev server (`http://localhost:43124`)
- `pnpm dev:convex` — run Convex dev for `nidus-pdf`
- `pnpm typecheck` — typecheck all workspace packages
- `pnpm test` — run Convex (`vitest`) + web (`node --test`) tests
- `pnpm lint` — run `oxlint`
- `pnpm build:web` — production Vite + Cloudflare Worker build
