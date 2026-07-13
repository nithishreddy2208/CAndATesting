# fixtures/

Reusable Playwright fixtures, composed into a single custom `test` via `mergeTests()` in
`fixtures/index.ts`. Specs and page objects should always do:

```ts
import { test, expect } from '../../fixtures';
```

not `import { test } from '@playwright/test'` — the latter has none of the fixtures below.

| File | Fixture(s) | Purpose |
|---|---|---|
| `api.fixture.ts` | `apiContext` | Standalone `APIRequestContext` for direct backend calls, independent of the UI `page` |
| `mock.fixture.ts` | `mockApi` | `ApiMocker` bound to the test's `page`; auto-clears routes after each test |
| `auth.fixture.ts` | `storageStatePathFor` | Resolves a saved `storageState` file for a role, or `undefined` if not yet generated |
| `logger.fixture.ts` | `testLogger` | Per-test scoped logger, auto-logs start/finish |

**Adding a new fixture:** create `fixtures/<name>.fixture.ts` following the pattern above (extend
`base` from `@playwright/test`, export `test`), then add it to the `mergeTests(...)` list in
`fixtures/index.ts`. This keeps each developer's fixture change to two small, independent diffs —
their own file, plus one line in `index.ts` — instead of everyone editing one giant fixture file.
