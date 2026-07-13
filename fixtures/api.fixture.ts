import { test as base, request, type APIRequestContext } from '@playwright/test';
import { getBaseUrl } from '../utils/env/envUtils';

export interface ApiFixtures {
  /** A standalone API request context, independent of the browser `page`. Use it for direct
   * backend calls — test setup/teardown, pure contract checks — without driving the UI. Disposed
   * automatically after each test. */
  apiContext: APIRequestContext;
}

export const test = base.extend<ApiFixtures>({
  apiContext: async ({}, use) => {
    const context = await request.newContext({
      baseURL: getBaseUrl(),
      ignoreHTTPSErrors: true,
    });
    await use(context);
    await context.dispose();
  },
});

export { expect } from '@playwright/test';
