import fs from 'fs';
import path from 'path';
import type { FullConfig } from '@playwright/test';
import { STORAGE_STATE_DIR } from '../../constants/storage.constants';
import { getBaseUrl, getTestEnv } from './envUtils';
import { logger } from '../logger/logger';

/**
 * Runs once before the entire suite (wired via `globalSetup` in `playwright.config.ts`).
 *
 * Keep this file environment-validation/bootstrapping ONLY. Feature-specific setup — most
 * importantly "log in as a test user and save `storageState`" — belongs in a dedicated
 * `*.setup.ts` project added later (see README-AUTOMATION.md → "Storage state / auth setup
 * pattern"), not here. This file has no knowledge of any page, selector, or credential.
 */
export default async function globalSetup(_config: FullConfig): Promise<void> {
  const baseUrl = getBaseUrl();
  if (!baseUrl) {
    throw new Error(
      'BASE_URL is not configured. Copy .env.automation.example to .env.automation and set ' +
        'BASE_URL (or TEST_ENV plus the matching *_BASE_URL), or export BASE_URL in CI.'
    );
  }

  const storageStateDir = path.resolve(process.cwd(), STORAGE_STATE_DIR);
  fs.mkdirSync(storageStateDir, { recursive: true });

  logger.info(`env=${getTestEnv()} baseUrl=${baseUrl}`);
}
