# Migrating from v1 to v2

v2 of the starter is a fully TypeScript implementation. v1 was written in JavaScript. This document explains what changed and how to stay on v1 if you prefer.

## Staying on v1

v1 is no longer under active feature development.

- The [`v1-main` branch](https://github.com/carbon-design-system/carbon-react-router-starter/tree/v1-main) receives dependency updates through Renovate. There are no routine releases from it.
- The [`v1.0.3` tag](https://github.com/carbon-design-system/carbon-react-router-starter/releases/tag/v1.0.3) is the final v1 release.

To start a new project from v1:

```bash
# Latest v1, including Renovate dependency updates
npx degit https://github.com/carbon-design-system/carbon-react-router-starter#v1-main new-folder

# Fixed v1 snapshot
npx degit https://github.com/carbon-design-system/carbon-react-router-starter#v1.0.3 new-folder
```

Projects that were already created from v1 are not affected. They keep working as they are.

## What changed in v2

- **File extensions:** Components are `.tsx` and other modules are `.ts`. Test files are `.test.tsx` or `.test.ts`. `vite.config.js` remains JavaScript.
- **Strict type checking:** `tsconfig.json` is new and enables strict mode. Run `npm run lint:types` to check types. It is part of `npm run lint` and of CI.
- **Server runs TypeScript directly:** The `dev`, `preview` and `preview:prod` scripts run `node src/server.ts`. Node strips the types, so server modules have some extra rules:
  - imports include the `.ts` extension
  - type-only imports use `import type`
  - only erasable syntax is allowed, so no `enum`, `namespace` or constructor parameter properties
- **Linting:** ESLint uses `typescript-eslint` for type-aware rules.
- **TypeScript 7 for type checking:** `tsc` comes from `typescript@7`, installed as `@typescript/native`. Tools that need the TypeScript API, such as `typescript-eslint`, use the TypeScript 6 compatibility package installed as `typescript`. The README's [TypeScript support](../README.md#typescript-support) section explains this.

## Moving an existing v1 project to v2

There is no automated migration. The practical approach is:

1. Add `tsconfig.json`, the TypeScript dev dependencies and the `lint:types` script from v2 to your project.
2. Rename files from `.js` and `.jsx` to `.ts` and `.tsx`, and fix the type errors the compiler reports.
3. Update the scripts that start the server so they point at `src/server.ts`.
4. Compare your ESLint configuration with the v2 [`eslint.config.js`](../eslint.config.js).
