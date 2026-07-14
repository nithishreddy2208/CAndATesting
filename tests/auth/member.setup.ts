import fs from 'fs';
import path from 'path';
import { test as setup } from '../../fixtures';
import { LoginPage } from '../../pages/auth/LoginPage';
import { memberUser } from '../../test-data/users/member.data';
import { MEMBER_STORAGE_STATE_PATH } from '../../constants/storage.constants';

/**
 * Login-once auth setup (see README-AUTOMATION.md §10).
 *
 * This runs a SINGLE real UI login for the shared member account and saves the resulting session
 * (the `ROtoken` etc. in localStorage) to `test-data/.auth/member.json`. Every browser project
 * declares `dependencies: ['setup']` and loads that file as its `storageState`, so specs start
 * already authenticated and no longer log in per test.
 *
 * Why this matters: the previous per-test login hammered the Capillary auth/customer APIs with
 * dozens of `token/generate` + `getbyemail` calls per run, which triggered backend rate-limiting
 * ("Account locked" / "Some error occurred"). This collapses that to one login per run.
 */
setup('authenticate as member', async ({ page }) => {
  fs.mkdirSync(path.dirname(MEMBER_STORAGE_STATE_PATH), { recursive: true });

  const loginPage = new LoginPage(page);

  // The Capillary customer API (customer/getbyemail) intermittently returns "Some error occurred",
  // which aborts login mid-chain. Since every test depends on this single login, retry it a few
  // times so a transient backend blip doesn't fail the whole run. A genuinely bad credential or a
  // sustained outage still fails loudly after the attempts are exhausted.
  const MAX_ATTEMPTS = 3;
  let lastError: unknown;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      await loginPage.open('EN');
      await loginPage.login(memberUser.email, memberUser.password);
      lastError = undefined;
      break;
    } catch (err) {
      lastError = err;
      // eslint-disable-next-line no-console
      console.warn(`[member.setup] login attempt ${attempt}/${MAX_ATTEMPTS} failed; retrying...`);
    }
  }
  if (lastError) throw lastError;

  await page.context().storageState({ path: MEMBER_STORAGE_STATE_PATH });
});
