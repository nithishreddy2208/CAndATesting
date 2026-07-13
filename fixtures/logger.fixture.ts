import { test as base } from '@playwright/test';
import { Logger } from '../utils/logger/logger';

export interface LoggerFixtures {
  /** A `Logger` pre-tagged with the running test's title, for consistent, greppable console
   * output. Automatically logs test start/finish (with final status). */
  testLogger: Logger;
}

export const test = base.extend<LoggerFixtures>({
  testLogger: async ({}, use, testInfo) => {
    const logger = new Logger(testInfo.title);
    logger.info('test started');
    await use(logger);
    logger.info(`test finished with status: ${testInfo.status}`);
  },
});

export { expect } from '@playwright/test';
