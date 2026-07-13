# tests/

Spec files. **No specs exist yet** — this folder only defines where they will go. Structure
mirrors `pages/` so a feature's page object(s) and its specs sit at the same "address":

```
tests/
├─ home/
├─ auth/          → login, register, reset-password, login-error specs
├─ dashboard/     → account/profile, name/dob/email/password edit, unsubscribe, delete, sign-out
├─ points/
├─ vouchers/
└─ api/           → pure API/contract specs that use `apiContext` instead of `page`
```

## Naming convention

- `<feature>.spec.ts` for UI specs, e.g. `tests/auth/login.spec.ts`.
- `<feature>.api.spec.ts` for API-only specs, e.g. `tests/api/customer.api.spec.ts`.
- One `*.setup.ts` file (when added) per authenticated role, e.g. `tests/auth/member.setup.ts` —
  see README-AUTOMATION.md → "Storage state / auth setup pattern".

## Imports

Always import the composed `test`/`expect` from `fixtures/`, not `@playwright/test` directly:

```ts
import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/auth/LoginPage';
```

## Tagging (smoke vs. regression)

Use the tag constants from `constants/tags.constants.ts` on `test()`/`test.describe()` — do not
invent ad-hoc tag strings, and do not split smoke/regression by folder (a single spec file
legitimately contains both):

```ts
test('member can log in with valid credentials', { tag: [TAGS.SMOKE, TAGS.REGRESSION] }, async ({ page }) => {
  ...
});
```

Run a subset with `npx playwright test --grep @smoke` (see `README-AUTOMATION.md`).

## Ownership / merge-conflict avoidance

Each subfolder is one feature area. Two developers working in `tests/points/` and
`tests/vouchers/` at the same time touch entirely separate files — the only shared files they both
depend on (`fixtures/`, `utils/`, `constants/`) are stable, generic, and reviewed independently of
feature work.
