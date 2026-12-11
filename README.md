# Nidus Folio

Part of the **Nidus** suite (`folio.nidus.sh`). Built on the same core stack as `nidus-assets`:

- **Web (`apps/web`)**: TanStack Start + React 19 + Tailwind CSS v4 on Cloudflare Workers (`nidus-pdf`)
- **Backend (`packages/convex`)**: Convex + Better Auth (`.nidus.sh` shared session)
- **Shared (`packages/shared`)**: Cross-client types, suite metadata, and utilities
- **Desktop (`apps/desktop`)**: Electron app (Mac, Windows, Linux) with its own `package-lock.json`
- **Mobile (`apps/mobile`)**: Expo Router + `@expo/ui` (iOS & Android)

## Quick start

```bash
pnpm install
pnpm dev:web        # http://localhost:43124
pnpm typecheck
pnpm test
pnpm lint
```
