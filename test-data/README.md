# test-data/

Test data, organized by domain. **No actual data files exist yet** beyond shared type contracts —
this folder defines where data will go and how it should be shaped.

```
test-data/
├─ types.ts            → Shared TypeScript contracts used by more than one domain
├─ users/               → Per-role test accounts, e.g. `member.data.ts` exporting a `TestUser`
├─ regions/              → Region/locale-specific fixtures (currency formatting, copy expectations)
├─ api-responses/        → JSON fixtures for ApiMocker.mockFromFixture(), one file per endpoint+scenario
└─ .auth/                → Playwright storageState output (gitignored — see its own README)
```

## Conventions

- **Typed data files:** `<domain>.data.ts`, exporting `const`s typed against an interface (define
  feature-specific interfaces next to their data file; only truly cross-cutting shapes belong in
  `types.ts`).
- **Raw JSON fixtures** (for `ApiMocker.mockFromFixture`): `<endpoint>.<scenario>.json`, e.g.
  `customer-points-history.warning-11003.json`, `customer-coupons.empty.json`. Name the scenario
  after the *behavior* being tested, not the raw HTTP status, so the filename stays meaningful
  even if the backend's exact status code changes.
- **No real credentials, ever.** Test accounts are test-environment-only; read passwords/secrets
  from environment variables (`utils/env/envUtils.ts` → `requireEnvVar`), not literals in a
  `.data.ts` file that gets committed.
- **No production PII.** Names/emails/DOBs in fixtures should be obviously synthetic — see
  `utils/common/helpers.ts` → `randomEmail()` for generating throwaway values instead of hardcoding.

## Ownership / merge-conflict avoidance

Like `pages/` and `tests/`, each subfolder is scoped to one domain — a developer adding
`users/member.data.ts` and another adding `api-responses/customer-coupons.expired.json` never
touch the same file.
