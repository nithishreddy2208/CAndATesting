import { test, expect } from '../../fixtures';
import { HomePage } from '../../pages/home/HomePage';
import { buildHashRoute } from '../../constants/routes.constants';
import { TAGS } from '../../constants/tags.constants';

/**
 * Module: Home (`/​:region/​home`) — CLAUDE.md §3.1.
 * Traceability: CADEMO_UI_TestCases.xlsx → TC-HOME-01, TC-HOME-02, TC-HOME-03.
 *
 * Fully static page — no backend calls are made, so nothing here needs `mockApi`.
 */
test.describe('Home page', () => {
  test(
    'renders the welcome heading, all 5 benefits, and both CTAs (TC-HOME-01)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const home = new HomePage(page);
      await home.goto();

      await expect(home.welcomeHeading).toBeVisible();
      await expect(home.benefitItems).toHaveCount(5);
      await expect(home.joinNowButton).toBeVisible();
      await expect(home.signInButton).toBeVisible();
    }
  );

  test(
    "'Join now' navigates to Register (TC-HOME-02)",
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const home = new HomePage(page);
      await home.goto();

      const register = await home.clickJoinNow();

      await expect(page).toHaveURL(buildHashRoute('REGISTER'));
      await expect(register.emailInput).toBeVisible();
    }
  );

  test(
    "'Sign in' navigates to Login (TC-HOME-03)",
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const home = new HomePage(page);
      await home.goto();

      const login = await home.clickSignIn();

      await expect(page).toHaveURL(buildHashRoute('LOGIN'));
      await expect(login.emailInput).toBeVisible();
    }
  );
});
