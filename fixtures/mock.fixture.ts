import { test as base } from '@playwright/test';
import { ApiMocker } from '../utils/api/apiMockUtils';

export interface MockFixtures {
  /** An `ApiMocker` pre-bound to the current test's `page`. See `utils/api/apiMockUtils.ts` and
   * CLAUDE.md → "API Mocking Strategy" for guidance on when to reach for this instead of a live
   * backend. All routes registered through it are automatically cleared after the test. */
  mockApi: ApiMocker;
}

export const test = base.extend<MockFixtures>({
  mockApi: async ({ page }, use) => {
    const mocker = new ApiMocker(page);
    await use(mocker);
    await mocker.clearAll();
  },
});

export { expect } from '@playwright/test';
