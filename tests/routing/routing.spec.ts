import { test, expect } from '../../fixtures';
import { BasePage } from '../../pages/base/BasePage';
import { HomePage } from '../../pages/home/HomePage';
import { LoginPage } from '../../pages/auth/LoginPage';
import { buildHashRoute } from '../../constants/routes.constants';
import { TAGS } from '../../constants/tags.constants';

/**
 * Module: Routing & Region Guards — CLAUDE.md §5 ("Region Fallback", hidden flow) and
 * `src/routes/AppRoutes.tsx` / `src/routes/ProtectedRoute.tsx`.
 * Traceability: CADEMO_UI_TestCases.xlsx → TC-NAV-01 .. TC-NAV-09.
 *
 * These tests exercise the app SHELL (region guard, protected-route guard) rather than any one
 * feature page's content, so several of them navigate directly to a Dashboard/Points URL as an
 * opaque destination — this intentionally does not build out Dashboard/Points page objects or
 * specs (out of scope for this module; see CLAUDE.md → PART 2 → "Assumptions").
 */

/** Matches the END of the current URL against `path` — used instead of `toHaveURL(path)`'s string
 * overload so every assertion here has unambiguous, exact-suffix semantics regardless of Playwright
 * version, since none of the route strings involved contain regex-special characters. */
function endsWithPath(path: string): RegExp {
  return new RegExp(`${path}$`);
}

test.describe('Routing & region guards', () => {
  test(
    'root URL redirects to the default region home (TC-NAV-01)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      await page.goto('/');

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('HOME', 'SK')));
      await expect(new HomePage(page).welcomeHeading).toBeVisible();
    }
  );

  test(
    'unknown region code falls back to the default region, preserving the rest of the path (TC-NAV-02)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      // "ZZ" is not a valid market — buildHashRoute still constructs it verbatim (it does not
      // validate region codes), which is exactly the malformed input this test needs.
      await page.goto(buildHashRoute('LOGIN', 'ZZ'));

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('LOGIN', 'SK')));
      await expect(new LoginPage(page).emailInput).toBeVisible();
    }
  );

  test(
    'unknown in-region path redirects to home (TC-NAV-03)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      test.fixme(
        true,
        'Known bug confirmed in the manual/assisted test run (CADEMO_UI_TestCases.xlsx ' +
          'TC-NAV-03, "Bug #8"): AppRoutes.tsx\'s catch-all route does `<Navigate to="home" ' +
          'replace />` — a RELATIVE redirect — from inside a nested <Routes>, which resolves by ' +
          'appending rather than replacing, producing an infinite React re-render loop ' +
          '(/SK/x/home/home/home/...) instead of landing on /SK/home. Using `test.fixme()` ' +
          '(skip) rather than `test.fail()` here deliberately: the loop is CPU-hogging (a real ' +
          '"Maximum update depth exceeded" React error fires repeatedly), so its wall-clock time ' +
          'is unpredictable under parallel multi-browser execution (~6s in isolation, 20s+ ' +
          'alongside other workers) — enough to occasionally blow past the suite\'s global ' +
          'per-test timeout instead of this test\'s own 5s assertion timeout, which reads as a ' +
          'genuine failure (with a retry) rather than the clean "expected failure" test.fail() ' +
          'is meant to produce. Remove test.fixme() and restore the assertion below once the ' +
          'catch-all route redirects to an absolute, region-aware path instead of a relative one.'
      );

      // Deliberately not using buildHashRoute here — "some-random-path" is intentionally not a
      // real route, which is the whole point of this scenario.
      await page.goto('/#/SK/some-random-path');

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('HOME', 'SK')), { timeout: 5_000 });
    }
  );

  test(
    'protected route is blocked when logged out (TC-NAV-04)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      // Every test starts from a brand-new, storage-less browser context (see
      // playwright.config.ts — no default `storageState`), so this is already a logged-out
      // session; no explicit "clear storage" step is needed.
      await page.goto(buildHashRoute('DASHBOARD'));

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('LOGIN', 'SK')));
      await expect(new LoginPage(page).emailInput).toBeVisible();
    }
  );

  test(
    'a valid region prefix (SI) loads that region\'s content (TC-NAV-05)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const home = new HomePage(page);
      await home.goto('SI');

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('HOME', 'SI')));
      await expect(page.getByText('Slovenija | SI', { exact: true })).toBeVisible();
    }
  );

  test(
    'region code is case-insensitive (TC-NAV-06)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      // Deliberately bypassing buildHashRoute (which uppercases its region argument) — a literal
      // lowercase segment is exactly what this scenario needs to prove is accepted unchanged.
      await page.goto('/#/sk/home');

      // isRegionCode('sk') is true (case-insensitive), so RegionGuard does NOT redirect — the URL
      // stays lowercase while RegionProvider resolves it to the SK market internally.
      await expect(page).toHaveURL(endsWithPath('/#/sk/home'));
      // The heading also renders a trailing "{brand.forYou}" span (e.g. "... for you"), so this
      // checks for the region-specific portion rather than the exact full string.
      await expect(new HomePage(page).welcomeHeading).toContainText('Vitajte v C&A');
    }
  );

  test(
    'EN region renders English content (TC-NAV-07)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const home = new HomePage(page);
      await home.goto('EN');

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('HOME', 'EN')));
      // Same nested-brand-span note as the case-insensitivity test above.
      await expect(home.welcomeHeading).toContainText('Welcome to C&A');
      await expect(home.signInButton).toHaveText('Sign in');
    }
  );

  test(
    'auth guard also covers nested protected routes (TC-NAV-08)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      await page.goto(buildHashRoute('DASHBOARD_POINTS'));

      await expect(page).toHaveURL(endsWithPath(buildHashRoute('LOGIN', 'SK')));
      await expect(new LoginPage(page).emailInput).toBeVisible();
    }
  );

  test(
    'an authenticated deep link to a nested protected route loads directly, without a redirect (TC-NAV-09)',
    { tag: [TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      // This test only needs to prove the ROUTE GUARD lets an authenticated session through —
      // not that the Points page itself renders correctly (out of scope for this module; see
      // CLAUDE.md → PART 2 → "Assumptions"). Every network call the destination page makes on
      // load is mocked with a minimal, generic success shape purely so the app's global 401
      // interceptor (src/services/apiClient.ts) doesn't bounce this fake session back to /login.
      await mockApi.mockFromFixture('**/customer/getbyemail**', 'test-data/api-responses/customer-getbyemail.success.json');
      await mockApi.mockFromFixture('**/lookup/customerDetails**', 'test-data/api-responses/lookup-customerDetails.active.json');
      await mockApi.mockJson('**/customer/get/subscription**', { subscriptions: [] });
      await mockApi.mockJson('**/customer/points/history**', { ledgerEntries: [] });
      await mockApi.mockJson('**/customers/transactions/get**', {});
      await mockApi.mockJson('**/user/reward/brand**', { rewardList: [] });

      const base = new BasePage(page);
      await base.seedAuthenticatedSession();

      await page.goto(buildHashRoute('DASHBOARD_POINTS'));

      // The guard let the navigation through — asserted by staying on the requested URL rather
      // than being bounced to /login.
      await expect(page).toHaveURL(endsWithPath(buildHashRoute('DASHBOARD_POINTS', 'SK')));
    }
  );
});
