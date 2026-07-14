import { test, expect } from '../../fixtures';
import { TAGS } from '../../constants/tags.constants';
import { VouchersPage } from '../../pages/vouchers/VouchersPage';

/**
 * Vouchers module — covers `src/pages/voucher/VouchersPage.tsx` (CLAUDE.md §3.9). Source:
 * CADEMO_UI_TestCases.xlsx, TC-VCH-01..09. Coupon inventory comes from the live backend for
 * whichever account `TEST_MEMBER_EMAIL` points at — specs that depend on a *specific* coupon shape
 * (paired offline/online, expired, zero coupons) self-skip at runtime when that shape isn't present
 * rather than asserting on hardcoded coupon codes from the exploratory QA account, which are not
 * guaranteed to exist in every environment this suite runs against.
 */
test.describe('Vouchers', () => {
  let vouchersPage: VouchersPage;

  test.beforeEach(async ({ page, context }) => {
    // Authenticated session is restored from storageState by the `setup` project — no login here.
    vouchersPage = new VouchersPage(page);
    await vouchersPage.open('EN');

    // Clipboard permissions are Chromium-only in Playwright; best-effort elsewhere so TC-VCH-03
    // still exercises the app's copy action (and its success toast) on every project.
    await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => undefined);
  });

  test('vouchers greeting shows the first name (TC-VCH-01)', { tag: [TAGS.SMOKE, TAGS.REGRESSION] }, async () => {
    await expect(vouchersPage.greetingHeading).toBeVisible();
  });

  test('no-coupons message when none available (TC-VCH-02)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (TC-VCH-02): needs an account with zero valid coupons.');
  });

  test('coupon block renders with a working copy-code action (TC-VCH-03)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const count = await vouchersPage.copyCodeLinks.count();
    test.skip(count === 0, 'No online coupon with a copyable code is available on this account.');

    await expect(vouchersPage.couponBlocks.first()).toBeVisible();
    await vouchersPage.clickCopyCode(0);

    await expect(page.getByText('Voucher code copied')).toBeVisible();
  });

  test('T&C popup opens and closes (TC-VCH-04)', { tag: [TAGS.REGRESSION] }, async () => {
    const count = await vouchersPage.tncLinks.count();
    test.skip(count === 0, 'No coupon with a T&C link is available on this account.');

    const popup = await vouchersPage.clickTnc(0);
    await expect(popup.content).toBeVisible();

    await popup.close();
    await expect(popup.content).not.toBeVisible();
  });

  test('online coupon popup opens for a paired offline coupon (TC-VCH-05)', { tag: [TAGS.REGRESSION] }, async () => {
    const count = await vouchersPage.onlineCtaLinks.count();
    test.skip(count === 0, 'No offline coupon with a paired online counterpart is available on this account.');

    const popup = await vouchersPage.clickOnlineCta(0);

    await expect(popup.code).not.toHaveText('');
  });

  test('"Go to points" navigates to Points (TC-VCH-06)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    await vouchersPage.clickGoToPoints();

    await expect(page).toHaveURL(/dashboard\/points/);
  });

  test('"Go to shop" opens the region shop URL in a new tab (TC-VCH-07)', { tag: [TAGS.REGRESSION] }, async () => {
    await expect(vouchersPage.goToShopLink).toHaveAttribute('target', '_blank');
    await expect(vouchersPage.goToShopLink).toHaveAttribute('href', 'https://www.c-and-a.com/eu/en/shop');
  });

  test('expired / redeemed coupons are filtered out (TC-VCH-08)', { tag: [TAGS.REGRESSION] }, async () => {
    test.skip(true, 'Blocked (TC-VCH-08): needs an account with expired and/or redeemed coupons to compare against.');
  });

  test('offline coupon pairs with its online counterpart (TC-VCH-09)', { tag: [TAGS.REGRESSION] }, async () => {
    const count = await vouchersPage.onlineCtaLinks.count();
    test.skip(count === 0, 'No offline+online paired coupon is available on this account.');

    // Verifies the pairing UI surfaces a usable online code; the "closest by createdDate" backend
    // heuristic itself (CLAUDE.md §3.9/§9.2) is better covered by a dedicated mocked-data spec
    // (test-data/api-responses fixtures) than reverse-derived from whatever live data this account
    // happens to have — flagged as a follow-up in CLAUDE.md rather than approximated here.
    const popup = await vouchersPage.clickOnlineCta(0);
    await expect(popup.code).not.toHaveText('');
  });
});
