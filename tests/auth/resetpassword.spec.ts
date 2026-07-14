import { test, expect } from '../../fixtures';
import { TAGS } from '../../constants/tags.constants';
import { ResetPasswordPage } from '../../pages/auth/ResetPasswordPage';
import { PasswordUpdatePage } from '../../pages/auth/PasswordUpdatePage';
import { expectToast } from '../../utils/assertions/customAssertions';
import { randomEmail } from '../../utils/common/helpers';
import { memberUser } from '../../test-data/users/member.data';

/**
 * Reset / Update Password module — covers `src/pages/resetpassword/ResetPasswordPage.tsx` and
 * `src/pages/passwordupdate/PasswordUpdatePage.tsx`. Source: CADEMO_UI_TestCases.xlsx, TC-RST-01..09
 * and TC-PWU-01..02. Suite runs under the `EN` region throughout — see CLAUDE.md's automation notes
 * for why (no `data-testid`s on several other modules' pages force locale-fixed text locators, so
 * this module is kept consistent with the rest of the pass rather than mixing regions per spec).
 */
test.describe('Reset Password', () => {
  test('reset page loads with 3 fields and submit disabled (TC-RST-01)', { tag: [TAGS.SMOKE, TAGS.REGRESSION] }, async ({ page }) => {
    const resetPage = new ResetPasswordPage(page);
    await resetPage.open('EN');

    await expect(resetPage.emailInput).toBeVisible();
    await expect(resetPage.passwordInput).toBeVisible();
    await expect(resetPage.confirmPasswordInput).toBeVisible();
    await expect(resetPage.submitButton).toBeDisabled();
  });

  test('confirm password is read-only until new password is valid (TC-RST-02)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const resetPage = new ResetPasswordPage(page);
    await resetPage.open('EN');

    await resetPage.fillNewPassword('abc');
    await expect(resetPage.confirmPasswordInput).not.toBeEditable();

    await resetPage.passwordInput.fill('');
    await resetPage.fillNewPassword('Demo@1234');
    await expect(resetPage.confirmPasswordInput).toBeEditable();
  });

  test('mismatched confirm password blocks submit (TC-RST-03)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const resetPage = new ResetPasswordPage(page);
    await resetPage.open('EN');

    await resetPage.fillEmail(randomEmail());
    await resetPage.fillNewPassword('Demo@1234');
    await resetPage.fillConfirmPassword('Demo@9999');

    await expect(page.getByText('Both passwords must match')).toBeVisible();
    await expect(resetPage.submitButton).toBeDisabled();
  });

  test('valid submit opens the OTP popup (TC-RST-04)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    // Blocked: exercising this branch requires a test account whose password-reset actually
    // reaches the OTP step. On the account available to this pass, `token/generate` reports
    // `userRegisteredForPassword=false` and the app redirects to /register instead (see TC-RST-08's
    // passing coverage of exactly that branch) — the QA run recorded the same finding and flagged
    // it for re-test "on a freshly-registered account". Unblock by pointing TEST_MEMBER_EMAIL at an
    // account confirmed registered-for-password, then remove this skip.
    test.skip(true, 'Blocked (TC-RST-04): no available account reaches the OTP step — see CLAUDE.md automation notes.');
  });

  test('OTP confirm stays disabled until 6 digits are entered (TC-RST-05)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    test.skip(true, 'Blocked (TC-RST-05): depends on reaching the OTP popup — see TC-RST-04.');
  });

  test('invalid OTP shows an error and keeps the popup open (TC-RST-06)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    test.skip(true, 'Blocked (TC-RST-06): depends on reaching the OTP popup — see TC-RST-04.');
  });

  test('valid OTP navigates to the Password Update page (TC-RST-07)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    test.skip(true, 'Blocked (TC-RST-07): depends on reaching the OTP popup — see TC-RST-04.');
  });

  test('unregistered email redirects to Register (TC-RST-08)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const resetPage = new ResetPasswordPage(page);
    await resetPage.open('EN');

    await resetPage.submit(randomEmail(), 'Demo@1234', 'Demo@1234');

    // The app reuses `resetPassword.toasts.alreadyRegistered` ("This email address is already
    // registered") for the NOT-registered-for-password branch too — a copy mismatch in the app
    // itself (see ResetPasswordPage.tsx), not a mistake in this assertion. Confirmed against the
    // real source and the manual QA run (TC-RST-08's recorded Actual Result).
    await expectToast(page, 'This email address is already registered');
    await expect(page).toHaveURL(/\/register/);
  });

  test('resetting to the same current password shows the "same password" toast (TC-RST-09)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const resetPage = new ResetPasswordPage(page);
    await resetPage.open('EN');

    const otpPopup = await resetPage.submit(memberUser.email, memberUser.password, memberUser.password);

    await expectToast(page, 'Your new password is the same as the current one');
    await expect(otpPopup.otpBoxes.first()).not.toBeVisible();
  });
});

test.describe('Password Update', () => {
  test('success page shows the confirmation text (TC-PWU-01)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const passwordUpdatePage = new PasswordUpdatePage(page);
    await passwordUpdatePage.open('EN');

    await expect(page.getByText('Your password has been updated. Sign in with your new password.')).toBeVisible();
    await expect(passwordUpdatePage.signInButton).toBeVisible();
  });

  test('sign-in button navigates to Login (TC-PWU-02)', { tag: [TAGS.REGRESSION] }, async ({ page }) => {
    const passwordUpdatePage = new PasswordUpdatePage(page);
    await passwordUpdatePage.open('EN');

    await passwordUpdatePage.signIn();

    await expect(page).toHaveURL(/\/login(?!\/)/);
  });
});
