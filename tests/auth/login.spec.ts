import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/auth/LoginPage';
import { LoginErrorPage } from '../../pages/auth/LoginErrorPage';
import { mockMember, mockWrongPassword, mockUnregisteredEmail } from '../../test-data/users/mockMember.data';
import { buildHashRoute } from '../../constants/routes.constants';
import { TAGS } from '../../constants/tags.constants';

const FIXTURES_DIR = 'test-data/api-responses';

interface TokenGeneratePayload {
  identifierValue: string;
}

/**
 * Module: Login (`/​:region/​login`) — CLAUDE.md §3.2 and §8.1.
 * Traceability: CADEMO_UI_TestCases.xlsx → TC-LOGIN-01 .. TC-LOGIN-14, plus the Login-Error
 * continuations TC-ERR-01/02/04/05 (the error page is the direct navigation target of a failed
 * login — see CLAUDE.md §3.6 — so its negative-path coverage lives here rather than in a
 * separate, unassigned "Login Error" spec file).
 *
 * Every scenario that reaches the backend is mocked via `mockApi` — see CLAUDE.md → "API Mocking
 * Strategy" — so these tests never depend on a live Capillary environment or a real QA account.
 */
test.describe('Login page', () => {
  test(
    'loads with email, password, and a disabled submit button (TC-LOGIN-01)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      await expect(login.emailInput).toBeVisible();
      await expect(login.passwordInput).toBeVisible();
      await expect(login.submitButton).toBeVisible();
      await expect(login.submitButton).toBeDisabled();
    }
  );

  test(
    'submit stays disabled until the form is valid (TC-LOGIN-02)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      await login.fillEmail('test@demo.com');
      await expect(login.submitButton).toBeDisabled();

      await login.fillPassword('Demo@1234');
      await expect(login.submitButton).toBeEnabled();
    }
  );

  test(
    'invalid email format shows a validation error (TC-LOGIN-03)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      await login.fillEmail('abc');
      await login.emailInput.blur();

      await expect(login.emailError).toHaveText('Zadajte platnú e-mailovú adresu');
      await expect(login.submitButton).toBeDisabled();
    }
  );

  test(
    'empty email shows a required error once touched (TC-LOGIN-04)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      // The form validates in `mode: 'onChange'` (see LoginPage.tsx), so a pure focus+blur with no
      // value change never runs the resolver — the field must actually change value at least once
      // (type then clear) before blurring, to reach the same "touched, now-empty" state a real user
      // correcting a typo would (confirmed by direct exploration against the running app).
      await login.emailInput.fill('x');
      await login.emailInput.fill('');
      await login.emailInput.blur();

      await expect(login.emailError).toHaveText('Zadajte svoju e-mailovú adresu');
    }
  );

  test(
    'the password show/hide toggle works (TC-LOGIN-05)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();
      await login.fillPassword('Demo@1234');

      await expect(login.passwordInput).toHaveAttribute('type', 'password');

      await login.togglePasswordVisibility();
      await expect(login.passwordInput).toHaveAttribute('type', 'text');

      await login.togglePasswordVisibility();
      await expect(login.passwordInput).toHaveAttribute('type', 'password');
    }
  );

  test(
    'the space key is blocked in the password field (TC-LOGIN-06)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      // `.press()` fires a real keydown (unlike `.fill()`), which is what the app's space-key
      // block actually listens for — see CLAUDE.md §12.
      await login.passwordInput.click();
      await login.passwordInput.press(' ');

      await expect(login.passwordInput).toHaveValue('');
    }
  );

  test(
    'a valid login navigates to Vouchers (TC-LOGIN-07)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.registered.json`);
      await mockApi.mockFromFixture('**/v1/web/password/validate', `${FIXTURES_DIR}/password-validate.success.json`);
      await mockApi.mockFromFixture('**/customer/getbyemail**', `${FIXTURES_DIR}/customer-getbyemail.success.json`);
      await mockApi.mockFromFixture('**/lookup/customerDetails**', `${FIXTURES_DIR}/lookup-customerDetails.active.json`);

      const login = new LoginPage(page);
      await login.goto();
      await login.login(mockMember.email, mockMember.password);

      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('DASHBOARD_VOUCHERS')}$`));
    }
  );

  test(
    'wrong password routes to the error page with a password-invalid message (TC-LOGIN-08 / TC-ERR-01)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.registered.json`);
      await mockApi.mockFromFixture(
        '**/v1/web/password/validate',
        `${FIXTURES_DIR}/password-validate.invalid-password.json`
      );

      const login = new LoginPage(page);
      await login.goto();
      await login.fillEmail(mockMember.email);
      await login.fillPassword(mockWrongPassword);
      const errorPage = await login.submitExpectingErrorPage();

      await expect(errorPage.message).toHaveText(
        'Ale nie! Niečo nesedí. Skontrolujte svoje používateľské meno a heslo a skúste to znova.'
      );

      await errorPage.clickAction();
      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('LOGIN')}$`));
    }
  );

  test(
    'an unregistered email routes to the error page with a Register CTA (TC-LOGIN-09 / TC-ERR-02)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.unregistered.json`);

      const login = new LoginPage(page);
      await login.goto();
      await login.fillEmail(mockUnregisteredEmail);
      await login.fillPassword('Demo@1234');
      const errorPage = await login.submitExpectingErrorPage();

      await expect(errorPage.message).toHaveText(
        'Ale nie, niečo asi nie je v poriadku: táto e-mailová adresa nie je registrovaná.'
      );

      await errorPage.clickAction();
      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('REGISTER')}$`));
    }
  );

  test(
    'a deletion-pending account is blocked at login (TC-LOGIN-14 / TC-ERR-04)',
    { tag: [TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.registered.json`);
      await mockApi.mockFromFixture('**/v1/web/password/validate', `${FIXTURES_DIR}/password-validate.success.json`);
      await mockApi.mockFromFixture('**/customer/getbyemail**', `${FIXTURES_DIR}/customer-getbyemail.success.json`);
      await mockApi.mockFromFixture(
        '**/lookup/customerDetails**',
        `${FIXTURES_DIR}/lookup-customerDetails.deletion-pending.json`
      );

      const login = new LoginPage(page);
      await login.goto();
      await login.fillEmail(mockMember.email);
      await login.fillPassword(mockMember.password);
      const errorPage = await login.submitExpectingErrorPage();

      await expect(errorPage.message).toHaveText(
        'Ale nie, niečo asi nie je v poriadku: prebieha odstránenie účtu a táto činnosť sa dokončí do 24 hodín.'
      );
      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('LOGIN_ERROR')}$`));
    }
  );

  test(
    'the login request lowercases the entered email (TC-LOGIN-10 / TC-LOGIN-13)',
    { tag: [TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      const capture = await mockApi.mockAndCapture('**/v1/web/token/generate', {
        status: { success: true },
        user: { sessionId: 'mock-session-id', userRegisteredForPassword: true },
      });
      await mockApi.mockFromFixture('**/v1/web/password/validate', `${FIXTURES_DIR}/password-validate.success.json`);
      await mockApi.mockFromFixture('**/customer/getbyemail**', `${FIXTURES_DIR}/customer-getbyemail.success.json`);
      await mockApi.mockFromFixture('**/lookup/customerDetails**', `${FIXTURES_DIR}/lookup-customerDetails.active.json`);

      const login = new LoginPage(page);
      await login.goto();
      await login.login('TEST@DEMO.COM', 'Demo@1234');

      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('DASHBOARD_VOUCHERS')}$`));

      const captured = capture.last();
      expect(captured).toBeDefined();
      expect((captured!.postData as TokenGeneratePayload).identifierValue).toBe('test@demo.com');
    }
  );

  test(
    "'Forgot password' navigates to Reset Password (TC-LOGIN-11)",
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      await login.clickForgotPassword();

      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('LOGIN_RESET_PASSWORD')}$`));
    }
  );

  test(
    "'Not a member' navigates to Register (TC-LOGIN-12)",
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();

      const register = await login.clickNotMember();

      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('REGISTER')}$`));
      await expect(register.emailInput).toBeVisible();
    }
  );

  test(
    'visiting the error page directly (no flags set) renders no error content (TC-ERR-05)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      // Fresh context per test (see routing.spec.ts) means no prior page has set any of the four
      // localStorage flags this page reads — see CLAUDE.md §3.6 / §9.5.
      const errorPage = new LoginErrorPage(page);
      await errorPage.goto();

      await expect(errorPage.section).toHaveCount(0);
    }
  );
});
