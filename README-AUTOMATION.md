# Playwright Automation — README

Practical, day-to-day guide for running and extending the test automation framework that lives
inside this repository (`tests/`, `pages/`, `fixtures/`, `utils/`, `test-data/`, `constants/`,
`reports/`). For the architectural rationale, coding standards, and strategy docs (POM strategy,
API mocking strategy, git branching, MCP usage, etc.), see **`CLAUDE.md` → "PART 2 — Playwright
Automation Framework"**.

> Feature automation exists so far for **Home, Routing & Region Guards, Register, and Login**
> (see `CLAUDE.md` → PART 2 → §25). Dashboard/Points/Vouchers/Reset Password/Password Update/
> Social Login still only have the shared, reusable layer (fixtures/utils/constants) plus the
> folder structure to add their automation into later.

---

## 1. How to Install

Automation dependencies are already declared in the root `package.json` (`@playwright/test`,
`dotenv`) alongside the app's own dependencies — there is nothing to install separately from the
app.

```bash
# 1. Install all project dependencies (app + automation)
npm install

# 2. Install the Playwright browser binaries (Chromium/Firefox/WebKit) + OS dependencies
npm run playwright:install

# 3. Create your local automation env file
cp .env.automation.example .env.automation
# then edit .env.automation — at minimum confirm BASE_URL matches how you run the app locally
```

`.env.automation` is gitignored — every developer keeps their own local copy. In CI, the same
variables are exported by the pipeline instead (see `CLAUDE.md` §23 "Integration Strategy").

---

## 2. How to Execute

**You don't need to start the app yourself for a local run.** `playwright.config.ts` has a
`webServer` entry that runs `npm run dev` automatically and waits for it to respond before any
test starts — this only kicks in when `BASE_URL` resolves to `localhost`/`127.0.0.1` (a
QA/staging/prod `BASE_URL` is assumed to be an already-deployed environment Playwright shouldn't
try to spawn). If you *already* have `npm run dev` running in another terminal, it's detected and
reused rather than started twice.

```bash
npm test             # headless, all projects (chromium/firefox/webkit/mobile-chrome), fullyParallel
```

If you'd rather manage the app yourself (e.g. to watch its console output live), that still works
exactly as before — just run `npm run dev` in one terminal and `npm test` in another; the
already-running server is detected and reused.

Other common invocations:

```bash
npm run test:headed        # same, but with visible browser windows
npm run test:ui            # Playwright's interactive UI mode (recommended while authoring specs)
npm run test:chromium      # restrict to a single browser project (fastest local feedback loop)
npx playwright test tests/points     # restrict to a folder (once specs exist there)
```

### Pointing at a different environment

```bash
TEST_ENV=qa npm test
# or, to bypass the named presets entirely:
BASE_URL=https://qa.example.com npm test
```

See `constants/environments.constants.ts` for how `TEST_ENV`/`BASE_URL` are resolved, and
`.env.automation.example` for the full list of variables.

---

## 3. How to Generate Reports

Every run produces:

| Output | Location |
|---|---|
| HTML report | `reports/html-report/` |
| Failure screenshots/videos/traces | `reports/test-results/<test>/` |
| JSON summary | `reports/results/results.json` |
| JUnit XML summary | `reports/results/results.xml` |

Open the HTML report after a run:

```bash
npm run report:show
```

Open a specific failed test's trace directly:

```bash
npx playwright show-trace reports/test-results/<test-folder>/trace.zip
```

All of `reports/` is regenerated on every run and gitignored (except `reports/README.md`) — never
hand-edit anything under it.

---

## 4. How to Execute Smoke Tests

Once specs exist and are tagged per `constants/tags.constants.ts` (see `tests/README.md` →
"Tagging"):

```bash
npm run test:smoke
# equivalent to: playwright test --grep @smoke
```

---

## 5. How to Execute the Regression Suite

```bash
npm run test:regression
# equivalent to: playwright test --grep @regression
```

Tags are not mutually exclusive — a spec can (and often should) carry both `@smoke` and
`@regression` if it belongs in both runs.

---

## 6. How to Execute One Spec

```bash
# by file path
npx playwright test tests/points/points-balance.spec.ts

# by file path + line number (a specific test in that file)
npx playwright test tests/points/points-balance.spec.ts:42

# by test name (substring match)
npx playwright test -g "member can view their points balance"
```

---

## 7. How to Debug

```bash
# Step through interactively with the Playwright Inspector
npm run test:debug
# or target one spec:
npx playwright test tests/points/points-balance.spec.ts --debug

# Playwright's UI mode — timeline, DOM snapshots, watch mode
npm run test:ui

# Force a full trace even for passing tests (default is retain-on-failure only)
npm run test:trace
```

Other useful flags:

```bash
npx playwright test --headed --slowmo=250   # slow down actions to watch what's happening
DEBUG=pw:api npx playwright test            # verbose Playwright API call logging
```

When a test fails in CI and you can't reproduce it locally, download the `reports/` artifact from
the CI run and open `reports/html-report/index.html` — it contains the same trace/screenshot/video
you'd get locally.

---

## 8. Framework Architecture (Summary)

```
constants/  →  utils/  →  fixtures/  →  pages/  →  tests/  →  reports/ (generated)
```

- **`constants/`** — routes, timeouts, tags, storage keys, environment presets. No logic, no I/O.
- **`utils/`** — env/logger/date/retry helpers, custom assertions, wait helpers, reusable UI
  actions, an API client + mocking utility. Pure, app-agnostic, reusable from any page object.
- **`fixtures/`** — Playwright fixtures (`apiContext`, `mockApi`, `storageStatePathFor`,
  `testLogger`), composed into one custom `test` in `fixtures/index.ts` via `mergeTests()`.
  **Always import `test`/`expect` from `fixtures/`, not `@playwright/test` directly.**
- **`pages/`** — Page Object Model classes. Implemented for Home/Auth (Login, Register, Login
  Error); still structure-only elsewhere — see `pages/README.md`.
- **`tests/`** — spec files. Implemented for Home/Routing/Auth (Login, Register); still
  structure-only elsewhere — see `tests/README.md`.
- **`test-data/`** — typed test data + JSON mock fixtures. Populated for Register/Login's mocked
  scenarios; still structure-only elsewhere — see `test-data/README.md`.
- **`playwright.config.ts`** — wires all of the above together: reporters, browser projects,
  timeouts, base URL, storage-state support, retry policy, parallel execution, global setup.

Full rationale for each of these decisions — naming conventions, coding standards, the POM
strategy, the API mocking strategy, the git branching strategy for parallel development, and how
Playwright's MCP server fits into authoring new page objects — is in **`CLAUDE.md` → PART 2**.

---

## 9. Folder Explanation (Quick Reference)

| Folder | What goes here | Status |
|---|---|---|
| `tests/` | Spec files, one subfolder per app module (`home`, `auth`, `dashboard`, `points`, `vouchers`) + `routing/` (cross-cutting) + `api/` for pure API specs | **home/auth/routing implemented**, rest structure only |
| `pages/` | Page Object classes: `base/` (shared `BasePage`), `components/` (Header/Footer/Toast/Loader), one folder per module | **base/home/auth implemented**, rest structure only |
| `fixtures/` | Reusable Playwright fixtures, composed in `fixtures/index.ts` | **implemented** |
| `utils/` | `env/`, `logger/`, `common/`, `assertions/`, `wait/`, `actions/`, `api/` helpers | **implemented** |
| `test-data/` | `users/`, `regions/`, `api-responses/`, `.auth/` (generated storage states) | **users/api-responses implemented**, rest structure only |
| `constants/` | `routes`, `timeouts`, `tags`, `storage`, `environments` | **implemented** |
| `reports/` | Generated HTML report, traces, screenshots, videos, JSON/JUnit | generated, gitignored |
| `playwright.config.ts` | Runner configuration | **implemented** |
| `tsconfig.automation.json` | Type-checking config for the automation code (`npm run typecheck:automation`) | **implemented** |
| `.env.automation.example` | Template for local automation env config | **implemented** |

Each folder also has its own `README.md` with more detail — start there when you're about to add
the first file into a "structure only" folder.

---

## 10. Storage State / Auth Setup Pattern (for when feature work begins)

No login automation exists yet. When it does, follow Playwright's standard pattern instead of
logging in inside every test:

1. Add `tests/auth/member.setup.ts` that logs in through the UI (using the eventual `LoginPage`)
   and calls `page.context().storageState({ path: 'test-data/.auth/member.json' })`.
2. In `playwright.config.ts`, uncomment the `setup` project and add
   `dependencies: ['setup']` to the browser projects that need to start authenticated.
3. Specs that need to start logged in either rely on the project-level `storageState` (once wired)
   or call `storageStatePathFor('member')` (from `fixtures/auth.fixture.ts`) to get the same file
   explicitly for a single test/context.

This keeps the (currently placeholder) `fixtures/auth.fixture.ts` mechanism ready to use the
moment a real setup script exists, without any change to the fixture itself.
