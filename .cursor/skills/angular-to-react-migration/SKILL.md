---
name: angular-to-react-migration
description: >-
  Migrate Angular (AngularJS or Angular 2+) projects to React with Vite and
  TypeScript, one feature at a time. All development and verification happens
  locally. Use when the user asks to migrate, port, convert, or rewrite an
  Angular app to React, Vite, TSX, or modernize an Angular codebase. Covers
  routing, state, forms, services, styles, assets, auth guards, interceptors,
  and visual fidelity verification.
---

# Angular → React (Vite + TypeScript) Migration

Migrate one feature at a time into a clean React + Vite + TypeScript project.
All development and testing is done locally using `npm run dev`. Map Angular
concepts to idiomatic React patterns. Never copy Angular structure or
dependencies blindly.

---

## Phase 0 — Intake (always ask first)

Before any code, gather answers to ALL of these via a SINGLE `AskQuestion`
call (one round-trip). Use the exact IDs, prompts, and options below — they
are referenced elsewhere in this skill.

```json
{
  "title": "Migration Intake Questions",
  "questions": [
    {
      "id": "state_management",
      "prompt": "State management approach?",
      "options": [
        {
          "id": "context",
          "label": "React Context (auth/toast + local useState for forms)"
        },
        { "id": "redux", "label": "Redux Toolkit + RTK Query" },
        { "id": "zustand", "label": "Zustand" },
        { "id": "suggest", "label": "Suggest based on Angular codebase" }
      ]
    },
    {
      "id": "ui_library",
      "prompt": "UI component library?",
      "options": [
        {
          "id": "scss_port",
          "label": "Port existing SCSS as-is (pixel-parity)"
        },
        { "id": "antd", "label": "Ant Design" },
        { "id": "mui", "label": "MUI (Material UI)" },
        { "id": "suggest", "label": "Suggest based on Angular codebase" }
      ]
    },
    {
      "id": "api_approach",
      "prompt": "API / HTTP client approach?",
      "options": [
        { "id": "axios", "label": "axios (with interceptors)" },
        { "id": "fetch", "label": "Native fetch" },
        { "id": "rtk_query", "label": "RTK Query (requires Redux Toolkit)" }
      ]
    },
    {
      "id": "target_location",
      "prompt": "Where should the React project be created?",
      "options": [
        {
          "id": "sibling",
          "label": "New react-app/ sibling folder (recommended)"
        },
        { "id": "in_place", "label": "In-place (replace Angular files)" }
      ]
    },
    {
      "id": "browser_support",
      "prompt": "Browser support requirements?",
      "options": [
        {
          "id": "modern",
          "label": "Modern browsers only (Chrome, Firefox, Safari, Edge)"
        },
        { "id": "ie11", "label": "Must support IE11" },
        { "id": "legacy", "label": "Must support other legacy browsers" },
        { "id": "all", "label": "All of the above (modern + IE11 + legacy)" }
      ]
    }
  ]
}
```

**Defaults when user picks "suggest":** Context for auth/toast + local
`useState` for forms (upgrade to Redux Toolkit only on heavy NgRx, Zustand on
many unrelated global stores); port SCSS as-is for pixel-parity (Ant Design
where Angular Material was used); always `react-hook-form` for forms.

**Critical integrations — auto-detected (no question needed).** Scan
`package.json` for non-Angular, non-build runtime deps and `src/app/` for
SDK patterns (`localStorage`, `FileReader`, `gtag(`, inline third-party
fetches). For each: framework-agnostic packages (`jspdf`, `socket.io-client`)
work as-is; `ng-*` / `ngx-*` / `@angular/*` need a React equivalent (search
`react-*` / `@react-*`). Present the mapping to the user to confirm.

**After the user selects answers**, also ask for **priority flows** as a
free-text follow-up (this cannot be multiple-choice because it varies per
project):

> "List your migration priority flows in order
> (e.g. login → register → dashboard → vouchers → points → …).
> Each flow you list will be migrated AND visually pinned against the Angular
> baseline (Phase 5 Step 9) before we move to the next."

**MANDATORY GATE — Do NOT proceed until ALL intake answers + priority flows
are in.** If the user skips any, re-ask. Then create a short TODO list and
begin Phase 1.

---

## Phase 1 — Audit the Angular Project

Before writing any React code, understand what you're migrating.

### 1a. Scan the codebase

Categorize every file under `src/app` by suffix: `.module.ts`,
`.component.ts/.html/.scss`, `.service.ts`, `.guard.ts`, `.interceptor.ts`,
`.pipe.ts`, `.directive.ts`, `.resolver.ts`, `.validator.ts`, `*routing*`,
`.model.ts/.interface.ts/.type.ts`. Also list `src/environments/*` and
`src/assets/`. Find layout wrappers via `grep -rl "router-outlet" src/app/`.

Read `angular.json`, `package.json`, all routing modules, and environment files.

### 1b. Document third-party dependencies

Note every dependency in the Angular `package.json` that has a runtime effect:
RxJS operators used, Angular Material components, barcode/QR libs, OTP inputs,
date libs, crypto libs, analytics SDKs. Each one needs a React equivalent
(or removal).

**CRITICAL — Audit implicit global dependencies.** Check `angular.json` `styles`
and `scripts` arrays, plus `styles.scss` `@import` statements. These often pull
in CSS frameworks (Bootstrap, Angular Material themes) whose resets and baseline
styles silently shape every element on every page. Missing these causes subtle
spacing, font-sizing, and layout differences that are hard to debug later.
Document each global stylesheet and what it provides (resets, grid, typography,
component styles).

### 1c. Visual reference for fidelity

The Angular `.component.html` templates and `.component.scss` files are the
source of truth for visual fidelity. For each page being migrated:

- Read the full HTML template to capture every element, text, and layout
- Read the full SCSS to capture colors, spacing, fonts, and breakpoints
- Note every CSS class name — use the same names in React for parity

If the user provides screenshots or a running Angular app URL, use those as
additional reference. But never depend on screenshots alone — the templates
are the authoritative source.

### 1d. Inventory all pages and create a migration tracker

Build a checklist of every Angular component that needs migrating, grouped by
the priority flows from intake:

```
Flow 1: Login
  - [ ] LoginComponent → LoginPage.tsx
  - [ ] AuthService.tokenGenerate → authService.ts / RTK mutation

Flow 2: Register
  - [ ] RegisterComponent → RegisterPage.tsx
  - [ ] RegisterComponent consent step → same file, step state
  ...

Total: N components across M flows
```

---

## Phase 2 — Scaffold (once)

```bash
npm create vite@latest react-app -- --template react-ts
cd react-appsk && npm i
```

### Install only what the chosen flows need

**Always install:**

- `react-router-dom` (routing)
- `axios` (if chosen for API)
- `sass` (if porting SCSS)
- `@playwright/test` as a dev dependency at the **workspace root** (NOT inside
  `react-app/`). Then run `npx playwright install chromium` once. The
  Angular and React apps are both driven by Playwright from the root, so the
  dependency lives there. This unblocks Phase 4g (visual-regression infra).

**Install based on intake answers:**

| If intake answer is... | Install                                               |
| ---------------------- | ----------------------------------------------------- |
| State: Redux Toolkit   | `@reduxjs/toolkit`, `react-redux`                     |
| State: Zustand         | `zustand`                                             |
| UI: Ant Design         | `antd`, `@ant-design/icons`                           |
| UI: MUI                | `@mui/material`, `@emotion/react`, `@emotion/styled`  |
| Forms: react-hook-form | `react-hook-form`                                     |
| API: RTK Query         | (included in `@reduxjs/toolkit`)                      |
| Dates needed           | `dayjs` (NOT moment — moment is deprecated and 300KB) |

**Defer** installing barcode libs, crypto libs, date pickers, map SDKs, payment
SDKs, etc. **until the feature that needs them**. Never mirror Angular's
`package.json`.

### Create `.env` from Angular environments

```bash
# Angular: environment.ts → React: .env
# Every variable prefixed with VITE_
VITE_API_BASE_URL=https://api.example.com
VITE_BRAND=mybrand
```

---

## Phase 3 — Folder Structure (feature-based)

```
src/
  assets/              # images, fonts (or use public/assets/)
  components/          # shared dumb components (Header, Footer, Loader…)
  config/              # env.ts (typed env reader), constants
  hooks/               # useDocumentTitle, useDebounce, …
  layouts/             # PublicLayout, PrivateLayout (Outlet-based)
  pages/
    <feature>/         # LoginPage.tsx + LoginPage.scss per flow
  routes/              # AppRoutes.tsx, ProtectedRoute.tsx
  services/            # authService.ts, customerService.ts (axios wrappers)
  store/               # Context providers OR Redux slices, depending on choice
  styles/              # global.scss (resets, fonts, shared classes)
  utils/               # validators.ts, storage.ts, dateHelpers.ts
```

One feature = one folder under `pages/`. Co-locate its `.scss`. Shared
primitives go to `components/`.

---

## Phase 4 — Infrastructure (once, before any feature)

Build the plumbing that every feature depends on. Do this once.

### 4a. Environment config

Create `src/config/env.ts` with typed env reader and safe defaults:

```typescript
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "",
  brand: import.meta.env.VITE_BRAND || "",
};
```

**CRITICAL — Asset URL helper** (needed when `vite.config.ts` sets a `base`
path). Create an `assetUrl()` helper that prepends the base path to asset
URLs.

### 4b. API client

Create `src/services/apiClient.ts` — a single axios instance with
request/response interceptors that:

- Attach `Authorization` header from localStorage
- Attach any brand/device headers the Angular app sends
- Handle 401 → redirect to `/login`
- Handle errors → show toast notification

**If RTK Query was chosen:** wrap the axios instance in a custom
`axiosBaseQuery` so interceptors are preserved.

**If plain axios was chosen:** export async functions per endpoint in service
files (e.g. `authService.ts`, `customerService.ts`).

### 4c. Routing

- Port Angular routes to `react-router-dom` nested routes. **Keep URLs
  identical** so existing bookmarks and links work.
- Angular `AuthGuard` / `CanActivate` → `ProtectedRoute.tsx` that reads the
  auth token from `localStorage` and redirects to `/login`.
- Angular layouts with `<router-outlet>` → React layout components with
  `<Outlet />`.
- Use `React.lazy()` + `<Suspense>` for code splitting on page routes.

### 4d. State management

**If Context was chosen:** create `AuthContext.tsx` and `ToastContext.tsx`.

**If Redux Toolkit was chosen:** create store with `configureStore`, auth
slice synced with localStorage, and RTK Query API slice.

**If Zustand was chosen:** create stores per domain (authStore, uiStore).

### 4e. Global styles and assets

1. Copy global styles to `src/styles/global.scss`.
2. **Port CSS resets from any global stylesheet** the Angular app imported
   via `angular.json` `styles` or `styles.scss` `@import` (Bootstrap, Angular
   Material themes, etc.). At minimum: `h1–h6`, `p`, `a`, `img`, `button`,
   `input`, `ul`, `ol`, `*::before/::after` (box-sizing), `html`, `body`.
   Bootstrap Reboot is a good reference. Without these, every page has
   subtle spacing/sizing drift hard to trace back.
3. Copy static assets from Angular `src/assets/` to React `public/assets/`,
   then verify counts match (`ls ... | wc -l`).

### 4f. Utility files to create once

- `src/utils/storage.ts` — `storage.get<T>(key)`, `storage.set`, `storage.remove`
  wrapping `localStorage` with JSON + try/catch.
- `src/utils/validators.ts` — validator functions (compatible with chosen form
  library).
- `src/hooks/useDocumentTitle.ts` — replaces Angular's `Title` service.

### 4g. Cross-app visual-regression infrastructure (one-time)

Build the Playwright scaffolding that pins every migrated route against the
Angular original. Do this BEFORE the first feature so Phase 5 Step 9 is
ready. Both apps run on different ports (Angular `4200`, React `4201`) so
they coexist. Everything below lives at the **workspace root** (not in
`react-app/`).

**Files to create** (see this project's working copies for canonical examples):

1. `playwright.angular.config.ts` — Angular config. `webServer` runs
   `npm start` on `4200`. For Webpack < 5 on Node 17+ add
   `env: { NODE_OPTIONS: '--openssl-legacy-provider' }`.
2. `playwright.react.config.ts` — React config. `webServer` runs `npm run dev`
   from `cwd: './react-app'` on `4201`.
3. `tests-visual/routes.ts` — `VISUAL_ROUTES: { name, path, auth? }[]`.
   Populated incrementally, one entry per Phase 5 loop. `auth: true`
   entries are filtered until auth mocking is wired.
4. `tests-visual/pages.spec.ts` — shared spec both configs run.
5. `scripts/generate-diff-report.mjs` — emits self-contained
   `visual-diff-report.html` with base64 expected/actual/diff per route
   (Playwright's own report needs Node 18+ and a server; this HTML opens
   anywhere).

**Both configs MUST share these settings** (same value, both files):

```ts
testDir: './tests-visual',
snapshotDir: './visual-baselines',
snapshotPathTemplate: '{snapshotDir}/{arg}{ext}',  // strips project/platform
use: { viewport: { width: <target>, height: <target> } },
expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.03, animations: 'disabled', caret: 'hide' } },
```

The shared `snapshotDir` + custom `snapshotPathTemplate` is what makes
Angular WRITE and React READ the same `<route>.png` file.

**Spec contract (`pages.spec.ts`).** For each route in `VISUAL_ROUTES`:

- Resolve per-framework path. If Angular uses `HashLocationStrategy`,
  prepend `#` for the Angular run. Detect via
  `test.info().config.configFile.includes('angular')`.
- Wait for SPECIFIC font weights:
  `await Promise.all([300, 400, 700].map(w => document.fonts.load(\`${w} 16px <FontName>\`)))`then`await document.fonts.ready`. `.ready` alone races first paint.
- Strip Angular CDK helpers via `addStyleTag`:
  `.cdk-live-announcer-element, .cdk-visually-hidden, .cdk-overlay-container, cdk-live-announcer { display: none !important }`.
  They're invisible but occupy layout, breaking dimension match.
- Save the live render to `react-renders/<name>.png` or
  `angular-renders/<name>.png` BEFORE `expect(page).toHaveScreenshot()` —
  Playwright deletes its own `-actual.png` on success and the diff report
  needs the artifact regardless.

**npm scripts** (workspace `package.json`):

- `baseline:angular` — `playwright test --config=playwright.angular.config.ts --update-snapshots`
- `baseline:angular:check` — same without `--update-snapshots`
- `test:react` — `playwright test --config=playwright.react.config.ts`
  (also `:ui`, `:headed`, `:report` variants)
- `report:diff` / `report:diff:open` — run `generate-diff-report.mjs`

**Deliberately do NOT add a `--update-snapshots` script for the React
config.** Angular is the single source of truth — the only way to update
a baseline is `npm run baseline:angular`.

**`.gitignore`** — ignore `test-results-*/`, `playwright-report-*/`,
`react-renders/`, `angular-renders/`, `visual-diff-report.html`.
**Do NOT ignore `visual-baselines/`** — that's the source of truth, commit it.

**`tsconfig.json`** — exclude `tests-visual`, both Playwright configs,
`test-results-*`, `playwright-report-*`, `visual-baselines`, and
`react-app` from the workspace TS compile.

**Threshold guidance.** Keep `maxDiffPixelRatio: 0.03` (3%). DO NOT tighten
below this — Angular renders at fractional pixel positions (e.g. y=297.53)
that React/Vite rounds (y=296), creating 2-5% inherent noise unfixable from
CSS. 3% is strict enough to catch real layout bugs (tested) and tolerant of
cross-framework sub-pixel rounding.

---

## Phase 5 — Migrate One Feature End-to-End (loop)

For each priority flow, do these steps **in order**, then verify before
moving on. Do NOT start the next feature until the current one builds and works.

### Step 1: Read the Angular source

Read **all** of these files for the feature:

- `*.component.ts` — the class, lifecycle hooks, methods
- `*.component.html` — the template (every element, every binding)
- `*.component.scss` — the styles
- The routing module that declares this component
- Every service method this component calls
- Any shared components it uses

### Step 2: Port services first

One function per Angular service method. Match headers exactly (auth tokens,
device IDs, brand headers, content types). Add TypeScript types for
request/response payloads.

**If RTK Query:** add endpoints to the API slice. Use `builder.mutation` for
POST/PUT/DELETE, `builder.query` for GET.

**If plain axios:** export async functions from service files.

### Step 3: Port the component

Convert to `.tsx` function component with hooks.

**Forms** — adapt to the chosen form library:

- `react-hook-form`: `useForm` with `mode: 'onChange'`, validators in
  `utils/validators.ts` returning `true | string`.
- Ant Design `<Form>`: `Form.useForm()` with rule objects.
  `{ required: true, message: '...' }`.

**Multi-step UIs** — local `useState` for step/panel/popup state.

**CRITICAL — Multi-step form unmounting bug:** when you use
`{step === 1 && <Form>...</Form>}`, changing step unmounts the Form and loses
all field values. Save form values to state BEFORE unmounting, or use CSS
`display: none` instead of conditional rendering to keep the form mounted.

**Side effects** — `useEffect` for fetch-on-mount. One effect per concern.

**RxJS** — `Observable`/`subscribe` → `async/await` + try/catch;
`BehaviorSubject` → Context or Zustand; nested `subscribe()` → sequential
`await`; `tap()` → code after `await` or RTK Query `onQueryStarted`.

### Step 4: Port styles

Create a sibling `.scss` mirroring the Angular `.component.scss`. Use the
**same class names** so HTML structure stays identical. **Scope the entire
file under `.<page-name>`** — never declare generic classes (`.main-layer`,
`.main-section`, `.inner-layer`) at root scope; eager imports inject CSS
globally and unscoped rules will leak across pages (pitfall #1). Replace
`::ng-deep` with a parent-scoped cascade. For Material inputs match the
underline; preserve `mat-hint` as `<div className="hint-text">`. When porting
shared components (Header/Footer/Layout), copy the outermost wrapper's
width/max-width constraints — Angular often puts them on the component, not
the parent layout.

### Step 5: Port validators

Convert Angular validators to `react-hook-form` validation rules in
`utils/validators.ts`. Each validator returns `true` (valid) or an error
message string.

### Step 6: Port assets

Copy only images/fonts the feature actually uses. Use the `assetUrl()` helper
for all `<img>` tags — never hardcode `/assets/`.

### Step 7: Wire the route

Add the page to `routes/AppRoutes.tsx`. Wrap with `ProtectedRoute` if auth is
required.

### Step 8: Verify locally

```bash
npx tsc --noEmit        # must compile with zero errors
npm run build            # must build successfully
npm run dev              # start local dev server
```

Then verify by code inspection:

- Every `<img>` uses `assetUrl()` — grep for hardcoded `/assets/` paths
- Every `<button>` and `<a>` from the Angular template exists in the React page
- Every form field has validation rules matching the Angular validators
- Every route in `AppRoutes.tsx` points to a real file (not a stub)
- The page file has meaningful content (>15 lines, imports services, has JSX)

### Step 9: Visual-regression gate (MANDATORY before next feature)

The React port MUST visually match the Angular original before the next
feature starts. Drift compounds — fixing it later means re-touching every
page above the offender.

1. Append `{ name, path }` to `tests-visual/routes.ts`. `name` is the PNG
   filename; `path` is React-style (spec rewrites to `/#<path>` for Angular).
2. Capture baseline: `npm run baseline:angular`.
3. **Eyeball `visual-baselines/<route>.png` first** — confirm it's the real
   page, not a redirect to home (hash-routing bug), login wall (auth
   redirect), or blank (lazy-load failure).
4. Compare React: `npm run test:react`.
5. **On failure, classify:**
   - **Dimension mismatch** (`Expected WxH1, received WxH2`): React is
     missing Angular's `.main-section { height: 92vh; overflow-y: scroll }`
     scroll container, OR CDK helpers leaked into the Angular screenshot
     (verify `addStyleTag` selectors in spec).
   - **Pixel diff > 3%**: open `test-results-react/.../<route>-diff.png`
     and cross-reference the **Common visual-regression pitfalls** table
     below. Fix one root cause at a time; the pixel ratio should
     monotonically decrease.
6. Iterate until exit 0 — and confirm previously-passing routes still pass
   (shared-file fixes in `global.scss` / `MatInput.tsx` can regress them).
7. `npm run report:diff` should show `N route(s) | 0 with diff | N matching`.
8. ONLY THEN mark the feature complete and move on.

---

## Phase 6 — Final Local Verification

After all features are migrated:

- **Checklist sweep.** Review every migrated page against the
  Feature-Complete Checklist at the bottom.
- **Asset paths.** `grep -r '\(src="/assets/\|src='\''/assets/\|url(/assets/\)' src/`
  must return zero matches (use `assetUrl()` everywhere).
- **Responsive styles.** `grep -r '@media' src/` then diff against Angular
  component SCSS files — every breakpoint must be ported.
- **Auth flow.** Verify by code inspection: `ProtectedRoute` reads token from
  `localStorage` and redirects to `/login` on missing; API client handles
  401; login stores tokens with the same `localStorage` keys Angular used;
  logout clears all auth keys.

### 6e. Completeness verification (no stubs, no missing pages)

Prevents the most common parallel-migration bug: stub components that
compile but render empty pages. Run BEFORE marking the project done.

- **Stub detection.** `find src/pages -name "*.tsx"` and flag any < 15 lines.
  Read each flagged file — must have real JSX + service calls, not just a
  test-id div.
- **Route-to-file consistency.** `grep -oP "import\('([^']+)'\)" src/routes/AppRoutes.tsx`
  — verify every lazy import resolves to an existing file. Watch for
  singular/plural and casing mismatches (e.g. route imports `VoucherPage`
  while real code lives in `VouchersPage`).
- **Cross-reference against Angular inventory** (Phase 1d). Every Angular
  component must have a real React file (>15 lines, imports services, real
  JSX) wired into `AppRoutes.tsx`.
- **Orphan detection.** Look for duplicate files serving the same purpose
  (e.g. `VoucherPage.tsx` + `VouchersPage.tsx`) — one is a stub; delete it.

---

## Coding Conventions

- **Files**: `PascalCase.tsx` for components/pages, `camelCase.ts` for
  services/hooks/utils. Hooks prefixed `use*`.
- **Styling**: one `.scss` per page, co-located. Share via `components/` or
  SCSS placeholders. No inline styles except dynamic values.
- **Testing hooks**: add `data-testid="<feature>-<element>"` on every
  interactive element for automated testing.

---

## Common visual-regression pitfalls

When Step 9 fails, walk this top-to-bottom. Format: **title** — symptom →
cause → fix.

1. **Unscoped page SCSS leaks across routes** — page X's text-align/spacing
   changes after porting page Y → Y declares generic classes (`.main-layer`,
   `.main-section`, `.inner-layer`, `.btn-section`) at root scope; eager
   imports inject globally → scope every page under `.<page-name>`, never
   put generic classes at root.
2. **Angular hash routing not handled** — every Angular baseline looks
   identical (home) → pre-Angular-7 uses `HashLocationStrategy`, so
   `/login` resolves to `/#/home` → prepend `#` for Angular in spec.
3. **CDK accessibility helpers in flow** — Angular screenshot 1-3 px taller,
   dimension mismatch → `cdk-live-announcer-element`, `cdk-visually-hidden`
   etc. are invisible but occupy layout → `addStyleTag` strip in spec
   (4g step "Spec contract").
4. **Font format mismatch (`.ttf` vs `.woff2`)** — page-wide sub-pixel text
   ghosting → same family name, different metrics → copy Angular's exact
   font files; match `format(...)` in `@font-face`.
5. **`font-display` mismatch** — smaller version of #4 → React defaults to
   `auto`, Angular uses `optional`/`swap` → mirror Angular's values in
   `global.scss`.
6. **Native `<input type="date">` placeholder** — `dd/mm/yyyy` visible in
   React, nothing in Angular → webkit always renders it for empty date
   inputs; Material's mat-datepicker doesn't → track `hasValue` in MatInput,
   tag empty with `mat-form-field--empty-datetime`, then
   `.mat-input::-webkit-datetime-edit { color: transparent }`.
7. **Floating label color** — date label blue in React, grey in Angular →
   hand-rolled `.mat-label--floating { color: brand }`; Material keeps
   `rgba(0,0,0,0.54)` constant → match.
8. **Hint/error pushes rows down** — one field with a hint is ~20 px taller,
   everything below drifts → hint as block child contributes to row
   height; Material's subscript wrapper is `position: absolute` →
   `.hint-text, .error { position: absolute; top: 100% }` in `global.scss`.
9. **Per-field 1-2 px row drift** — every text input 2 px shorter in
   React, cumulative drift → `.mat-form-field` padding doesn't match
   Material's 65 px row → `padding-top: 18px; padding-bottom: 10px`.
10. **Disabled button solid black** — solid black in React, light tan in
    Angular → no `:disabled` selector → copy Angular's
    `button:disabled { background: #c6c0b7; border-color: #c6c0b7; color: #fff }`.
11. **Page height drift** — dimension mismatch, React much shorter/taller →
    Angular's `.main-section` has `height: 92vh; overflow-y: scroll` →
    port verbatim.
12. **Threshold tightened below 0.03** — all routes fail at 1-3 % with no
    visible delta → cross-framework sub-pixel noise → revert
    `maxDiffPixelRatio` to `0.03`.

---

## Feature-Complete Checklist (run locally for EVERY flow)

- [ ] Services + types ported, headers (auth/device/brand/content-type) match Angular exactly
- [ ] Component renders with real API data; loading + error states (not just happy path)
- [ ] Forms: validators ported, submit disabled while invalid, error messages match Angular word-for-word
- [ ] Multi-step forms preserve values across step changes
- [ ] All buttons (incl. secondary/outline) and all links (Terms, Privacy, external) present
- [ ] Hint/helper text preserved below form fields
- [ ] Navigation paths + redirects match Angular; SCSS matches at mobile + desktop breakpoints
- [ ] Every `<img>` uses `assetUrl()` — no hardcoded `/assets/`
- [ ] Every interactive element has `data-testid`; every `localStorage` key matches Angular
- [ ] `tsc --noEmit` clean, `npm run build` clean, zero 404s in DevTools Network
- [ ] Page wired into `AppRoutes.tsx` (with `ProtectedRoute` if needed); file is real (>15 lines, services + JSX), no orphan duplicates
- [ ] Every Angular component from the Phase 1d inventory has a real React page with a matching route import path
- [ ] **Phase 5 Step 9 visual gate:** route in `tests-visual/routes.ts`, baseline PNG eyeballed, `npm run test:react` exits 0 with this route matching, previously-passing routes still pass, `npm run report:diff` shows `0 with diff`
