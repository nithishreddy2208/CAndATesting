import { mergeTests } from '@playwright/test';
import { test as apiTest } from './api.fixture';
import { test as mockTest } from './mock.fixture';
import { test as authTest } from './auth.fixture';
import { test as loggerTest } from './logger.fixture';

/**
 * The single composed `test` for the whole framework. Import `test`/`expect` from `fixtures`
 * (this file) in specs and page objects — never import `test` directly from `@playwright/test`
 * once a spec needs any of the fixtures below, or it silently won't have access to them.
 *
 * Adding a new cross-cutting fixture:
 *   1. Create `fixtures/<name>.fixture.ts` exporting its own `test = base.extend<...>({ ... })`.
 *   2. Add it to the `mergeTests(...)` call below.
 * This is the ONLY file that changes when a fixture is added — two developers adding unrelated
 * fixtures in parallel will only conflict on this one line, not on each other's fixture logic.
 */
export const test = mergeTests(apiTest, mockTest, authTest, loggerTest);

export { expect } from '@playwright/test';
