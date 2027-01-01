# CSS modules: performance notes (working draft for the PR)

These are working notes for the `css-modules` branch. They are not final documentation.
Figures come from the existing `dist/client` build and the current source. Re-measure before quoting any number in the PR.

## Baseline (before CSS modules)

- One render-blocking stylesheet: `<link rel="stylesheet" href="/src/index.scss" />` in `index.html`.
- Built CSS is about 2.29 MB uncompressed (`dist/client/assets/index-*.css`).
- Almost all of it is vendor CSS: `@carbon/ibm-products/css/index.min` plus the whole of `@carbon/react`.
- Application-authored SCSS is about 275 lines across six files, so it is a very small share of the total.
- Production SSR (`src/server.ts`) uses `dist/client/index.html` as the template. It does not inject per-route CSS or preload tags.

## Constraint: Carbon is configured once, globally

`@carbon/react` is imported as a single package and configured with `@use ... with (...)` in `src/index.scss`.

- Sass only allows `with` configuration the first time a module is loaded in a compilation.
- Each CSS module file is compiled on its own. If a module file did `@use '@carbon/react'`, it would emit the whole Carbon CSS again, hashed and duplicated.
- Hashing would also rename `.cds--*` selectors, which breaks Carbon.
- So the vendor CSS must stay in one global entry (`src/index.scss`), without hashed class names and cached on its own.
- Module files may only `@use '@carbon/react/scss/<partial>'` for tokens, mixins and functions. Those partials emit no CSS. The existing files already do this.
- A custom `$prefix` set via `with` would not reach module files. Today it isn't customized. Revisit this if it ever is.

## Where CSS modules can and cannot help

| Lever                           | Effect     | Notes                                                                                              |
| ------------------------------- | ---------- | -------------------------------------------------------------------------------------------------- |
| Vendor CSS (about 99% of bytes) | None       | Stays global. This is the real cost.                                                               |
| Per-route CSS splitting         | Small gain | `welcome` (47 lines) and `dashboard` (33 lines) are lazy routes. The saving is about 1 KB or less. |
| Shorter class names             | Tiny gain  | `cs--common-header__image-banner` becomes a short hash. Saves bytes in the HTML and CSS.           |
| Dead-style removal              | Tiny gain  | Unused exports are tree-shaken per module.                                                         |

Conclusion: modules alone will not move Core Web Vitals in a measurable way here. Any performance case has to be made together with the vendor CSS work below.

## Recommended structure if we proceed

1. Keep global (render-blocking, in `index.scss`): vendor CSS, theme and brand mixins, and styles needed on every route (`page-layout`, `commonHeader`, `footer`, `nav`).
2. Convert to modules only the route-specific styles: `welcome`, `dashboard` and (if it gets styles) `placeholder`.
3. Add CSS injection to the SSR server. Match the route and add `<link rel="stylesheet">` or `modulepreload` tags from the SSR manifest (already built via `--ssrManifest`).
4. Without step 3, module CSS in lazy chunks loads after the JS chunk. That causes a flash of unstyled content and delays LCP. It would be a regression compared with today.

## Where the real performance gain is (separate from modules)

- Replace the full `@carbon/ibm-products/css/index.min` import with per-component styles. Check which IBM Products components the app actually uses first.
- Import only the Carbon component styles in use, instead of all of `@carbon/react`.
- Confirm that Brotli or gzip is applied in production (`compression` is in the server). Measure the transfer size, not the raw size.
- Review `$font-display: 'block'` for text rendering delay.

## Cons and risks to document

- **Convention conflict**: module files must be imported from `.tsx` (`import styles from './x.module.scss'`). That conflicts with the "no SCSS imports in components" rule and with the comments in `Welcome.tsx`, `Dashboard.tsx` and `ProfilePanel.tsx`.
- **Flash of unstyled content**: see step 3 above. Dev SSR injects module CSS through Vite, but production needs explicit handling.
- **Global hooks need `:global`**: `.cs--content`, `.cs--side-nav` and the `.cs--page-layout` selectors are shared across files. `:where(...)`, bare element selectors (`h1`, `dd`, `p`) and sibling selectors like `.cs--side-nav ~ .cs--content` need `:global`, or they must stay in the global stylesheet. CSS modules also reject selectors with no local class.
- **`className` prop pass-through**: components like `PageLayout`, `WelcomeCallout` and `ProfilePanel` accept `className`. Callers would pass hashed names, so overriding styles from outside gets harder.
- **Tooling**:
  - `.module.scss` needs type declarations (`vite/client` covers this).
  - Stylelint's class pattern rules may need adjusting (see `docs/Stylelint.md`).
  - The BEM `cs--` naming and the BEM SCSS organization rule still apply inside modules, but the names are no longer easy to search for in the DOM. Use `generateScopedName` with readable names in dev.
  - Tests and Lighthouse or unlighthouse selectors that target class names would break.
- **Template value**: this is a starter template. Consumers lose stable, documented class hooks.

## Pros to document

- Style scoping and no accidental collisions between route styles.
- Route-level CSS splitting (small today, scales as the app grows).
- Shorter class names in production.
- Easier detection of unused styles.

## Measurement plan for the PR

1. Build `main` and `css-modules`. Record raw, gzip and Brotli sizes for each CSS file.
2. Run `npm run lighthouse` on both and compare FCP, LCP and CLS for `/` and `/dashboard`.
3. Throttle the network and CPU, and check for a flash of unstyled content on a hard load of `/dashboard`.
4. Run the vendor-trim experiment separately so its effect isn't credited to CSS modules.
