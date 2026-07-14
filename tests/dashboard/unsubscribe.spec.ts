import { test, expect } from '../../fixtures';
import { TAGS } from '../../constants/tags.constants';
import { DashboardPage } from '../../pages/dashboard/DashboardPage';
import { UnsubscribeInfoPage } from '../../pages/dashboard/UnsubscribeInfoPage';

/**
 * Subscribe / Unsubscribe module — covers the standalone
 * `src/pages/unsubscribeinfopage/UnsubscribeInfoPage.tsx` (CLAUDE.md §3.10). Source:
 * CADEMO_UI_TestCases.xlsx, TC-UNS-01..03. There is no in-app link to this route (CLAUDE.md notes
 * it's reachable only by direct URL, presumably an emailed-unsubscribe-link target), so every test
 * navigates to it directly.
 *
 * The in-Dashboard subscribe/unsubscribe popup flows (TC-DASH-08/09) live in `dashboard.spec.ts`
 * instead, since they're part of the Dashboard page itself in both the app and the excel's own
 * module taxonomy — this file owns only the standalone confirmation page. See CLAUDE.md's
 * automation notes for this split.
 *
 * TC-UNS-01/02 both require a specific subscription state; rather than treat that as blocked (the
 * manual QA run hit an unrelated account-access issue, not a genuine inaccessibility of the
 * feature), each test establishes its own precondition first via the Dashboard email-edit popups,
 * keeping the spec self-contained per the "tests must be independent" rule.
 */

async function ensureSubscribed(dashboardPage: DashboardPage): Promise<void> {
  const emailForm = await dashboardPage.editEmail();
  await expect(emailForm.subscribeCta.or(emailForm.unsubscribeCta)).toBeVisible();
  if (await emailForm.subscribeCta.isVisible()) {
    const popup = await emailForm.clickSubscribe();
    await popup.confirm();
    await expect(popup.doneMessage).toBeVisible();
    await popup.close();
  } else {
    await emailForm.close();
  }
}

async function ensureUnsubscribed(dashboardPage: DashboardPage): Promise<void> {
  const emailForm = await dashboardPage.editEmail();
  await expect(emailForm.subscribeCta.or(emailForm.unsubscribeCta)).toBeVisible();
  if (await emailForm.unsubscribeCta.isVisible()) {
    const popup = await emailForm.clickUnsubscribe();
    await popup.confirmBothSteps();
    await expect(popup.doneMessage).toBeVisible();
    await popup.close();
  } else {
    await emailForm.close();
  }
}

test.describe('Unsubscribe Info Page', () => {
  // Authenticated session is restored from storageState by the `setup` project — no per-test login.

  // The email-subscription flag is a single shared-account resource that other specs
  // (dashboard.spec.ts TC-DASH-08/09) also mutate in parallel across files. Re-establish the
  // precondition and re-check the info page together via expect.toPass, so a concurrent flip
  // between "set state" and "assert" just triggers a retry instead of a false failure.
  test('unsubscribed state shows the "left" content (TC-UNS-01)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    const unsubscribeInfoPage = new UnsubscribeInfoPage(page);

    await expect(async () => {
      await dashboardPage.open('EN');
      await ensureUnsubscribed(dashboardPage);
      await unsubscribeInfoPage.open('EN');
      await expect(unsubscribeInfoPage.leftTitle).toBeVisible({ timeout: 5000 });
    }).toPass({ timeout: 45000, intervals: [1000, 2000, 5000] });
  });

  test('subscribed state shows the "back" content (TC-UNS-02)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    const unsubscribeInfoPage = new UnsubscribeInfoPage(page);

    await expect(async () => {
      await dashboardPage.open('EN');
      await ensureSubscribed(dashboardPage);
      await unsubscribeInfoPage.open('EN');
      await expect(unsubscribeInfoPage.backTitle).toBeVisible({ timeout: 5000 });
    }).toPass({ timeout: 45000, intervals: [1000, 2000, 5000] });
  });

  test('back button returns to Dashboard (TC-UNS-03)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const unsubscribeInfoPage = new UnsubscribeInfoPage(page);
    await unsubscribeInfoPage.open('EN');

    await unsubscribeInfoPage.clickBack();

    await expect(page).toHaveURL(/dashboard(?!\/)/);
  });
});
