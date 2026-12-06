# Design Market Frontend

## Supported versions

- Node.js: 24.x
- npm: 11.x
- Git: 2.45 or newer

This repository contains the baseline React and TypeScript toolchain only. Product screens, mock services and backend integration are not implemented in this phase.

## Local setup

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Quality commands

```powershell
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npm run test:e2e
npm run preview
```

End-to-end tests require Playwright browser binaries:

```powershell
npx playwright install chromium
```
