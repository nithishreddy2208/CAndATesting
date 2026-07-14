import { test, expect } from '../../fixtures';
import { TAGS } from '../../constants/tags.constants';
import { PointsPage } from '../../pages/points/PointsPage';

/**
 * Points module — covers `src/pages/points/PointsPage.tsx` (CLAUDE.md §3.8). Source:
 * CADEMO_UI_TestCases.xlsx, TC-PTS-01..10.
 *
 * Per the brief for this pass, the Points module has limited access on the account available to
 * this framework (a fresh/near-zero-history loyalty account) — scenarios that need mixed,
 * multi-page, or pending transaction history (TC-PTS-03/04/07/08/09) are NOT automated here and are
 * explicitly skipped with the reason below rather than invented against data this suite cannot
 * produce. See CLAUDE.md's "Blocked Points scenarios" section for the full list and what would
 * unblock each one (a seeded account with real purchase/return/promotion transaction history).
 */
test.describe('Points', () => {
  let pointsPage: PointsPage;

  test.beforeEach(async ({ page }) => {
    // Authenticated session is restored from storageState by the `setup` project — no login here.
    pointsPage = new PointsPage(page);
    await pointsPage.open('EN');
  });

  test('points page shows the loyalty balance (TC-PTS-01)', { tag: [TAGS.SMOKE, TAGS.REGRESSION] }, async () => {
    await expect(pointsPage.balanceHeading).toBeVisible();
    await expect(pointsPage.membershipStartedText).toBeVisible();
  });

  test('empty history shows the empty-state message (TC-PTS-02)', { tag: [TAGS.REGRESSION] }, async () => {
    const hasHistory = (await pointsPage.ledgerEntries.count()) > 0;
    test.skip(hasHistory, 'This account already has ledger history, so the empty-state cannot be observed.');

    await expect(pointsPage.historyEmptyText).toBeVisible();
  });

  test('points history lists only whitelisted, filtered events (TC-PTS-03)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (Points limited access): needs an account with real transaction history to verify event filtering.');
  });

  test('"show history" expands then paginates (TC-PTS-04)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (Points limited access): needs an account with many transactions to observe pagination.');
  });

  test('"more info" popup opens and closes (TC-PTS-05)', { tag: [TAGS.REGRESSION] }, async () => {
    const popup = await pointsPage.clickMoreInfo();
    await expect(popup.content).toBeVisible();

    await popup.close();
    await expect(popup.content).not.toBeVisible();
  });

  test('"go to vouchers" navigates back (TC-PTS-06)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    await pointsPage.clickGoToVouchers();

    await expect(page).toHaveURL(/dashboard\/vouchers/);
  });

  test('"show more" expands first, then paginates on a second click (TC-PTS-07)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (Points limited access): needs an account with many transactions to observe expand-then-paginate.');
  });

  test('ledger shows only whitelisted event types (TC-PTS-08)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (Points limited access): needs an account with mixed transaction event types.');
  });

  test('pending points show a "pending" label and correct sign (TC-PTS-09)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (Points limited access): needs an account with a pending transaction.');
  });

  test('CMS deal / how-it-works content renders without breaking layout (TC-PTS-10)', { tag: [TAGS.REGRESSION] }, async () => {
    await expect(pointsPage.dealSection).toBeAttached();
  });
});
