# constants/

Framework-wide constant values. Nothing here should ever need `await` or touch the network — if it
does, it belongs in `utils/` instead.

| File | Contents |
|---|---|
| `environments.constants.ts` | Named environment presets (`dev`/`qa`/`staging`/`prod`) and `getBaseUrl()` resolution order |
| `timeouts.constants.ts` | Central timeout values in ms |
| `tags.constants.ts` | `@smoke` / `@regression` / etc. tag strings for `--grep` filtering |
| `storage.constants.ts` | App `localStorage` key names (mirrors `src/utils/storage.ts`) + the Playwright `storageState` output directory |
| `routes.constants.ts` | Route path templates mirroring `src/routes/AppRoutes.tsx`, plus `buildRoute()`/`buildHashRoute()` helpers |

Import from the barrel (`constants`) in specs/page objects; import from the specific file when
writing framework code inside `utils/`, `fixtures/`, or `playwright.config.ts` to avoid pulling in
unrelated constants.

**Adding a new constant:** add it to the relevant existing file, or create a new
`<domain>.constants.ts` file and re-export it from `index.ts`. Do not add feature/page-specific
values (e.g. a specific coupon's discount value) here — those belong in `test-data/`.
