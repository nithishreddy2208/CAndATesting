import fs from 'fs';
import path from 'path';
import { test as base } from '@playwright/test';
import { STORAGE_STATE_DIR } from '../constants/storage.constants';

export interface AuthFixtures {
  /**
   * Resolves the saved `storageState` file path for a given role (e.g. `"member"`), or
   * `undefined` if none exists yet. Callers should fall back to a normal, unauthenticated `page`
   * (and log in through the UI themselves) when this returns `undefined`.
   *
   * No login logic lives in this framework yet — that is intentionally left for feature work.
   * Once a `tests/auth/auth.setup.ts` project performs a real login and writes
   * `test-data/.auth/<role>.json`, this fixture will start resolving it automatically. See
   * README-AUTOMATION.md → "Storage state / auth setup pattern".
   */
  storageStatePathFor: (role: string) => string | undefined;
}

export const test = base.extend<AuthFixtures>({
  storageStatePathFor: async ({}, use) => {
    await use((role: string) => {
      const candidate = path.resolve(process.cwd(), STORAGE_STATE_DIR, `${role}.json`);
      return fs.existsSync(candidate) ? candidate : undefined;
    });
  },
});

export { expect } from '@playwright/test';
