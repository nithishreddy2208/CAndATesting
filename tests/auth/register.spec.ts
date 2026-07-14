import fs from 'fs';
import { test, expect } from '../../fixtures';
import { RegisterPage, type Salutation } from '../../pages/auth/RegisterPage';
import { buildValidRegistrationData } from '../../test-data/users/registration.data';
import { expectToast } from '../../utils/assertions/customAssertions';
import { buildHashRoute } from '../../constants/routes.constants';
import { TAGS } from '../../constants/tags.constants';

const FIXTURES_DIR = 'test-data/api-responses';

interface RegistrationIdentityPayload {
  identifierValue: string;
}

interface RegistrationProfilePayload {
  profiles: Array<{ firstName: string; lastName: string; fields: { salutation: string } }>;
  extendedFields: { gender: string; dob: string };
}

/**
 * Module: Register (`/​:region/​register`) — CLAUDE.md §3.3 and §8.2.
 * Traceability: CADEMO_UI_TestCases.xlsx → TC-REG-01 .. TC-REG-13.
 *
 * Any scenario that reaches the backend (successful registration, already-registered) is fully
 * mocked via `mockApi` — see CLAUDE.md → "API Mocking Strategy" — so these tests never depend on
 * a live Capillary environment or a seeded QA account.
 */
test.describe('Register page', () => {
  test(
    'loads with MRS pre-selected, all fields present, and submit disabled (TC-REG-01)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      await expect(page.locator('.radio-option input[value="MRS"]')).toBeChecked();
      await expect(register.emailInput).toBeVisible();
      await expect(register.firstnameInput).toBeVisible();
      await expect(register.surnameInput).toBeVisible();
      await expect(register.dobInput).toBeVisible();
      await expect(register.passwordInput).toBeVisible();
      await expect(register.submitButton).toBeDisabled();
    }
  );

  test(
    'password rules validate live, and satisfied rules stop showing (TC-REG-02)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      await register.fillPassword('abc');
      await expect(register.passwordErrors).toContainText(['Heslo musí mať aspoň 8 znakov']);
      await expect(register.passwordErrors).toContainText(['Vyžaduje sa veľké písmeno']);
      await expect(register.passwordErrors).toContainText(['Vyžaduje sa číslo']);
      // "abc" already has a lowercase letter — that one rule should NOT be listed as missing.
      await expect(register.passwordErrors).not.toContainText(['Vyžaduje sa malé písmeno']);

      await register.fillPassword('Abcdef12');
      await expect(register.passwordErrors).toHaveCount(0);
    }
  );

  test(
    'first/last name reject digits and special characters (TC-REG-03)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      await register.fillFirstName('John123');
      await expect(register.firstnameError).toHaveText('Zadajte platné meno');

      await register.fillSurname('Test$$');
      await expect(register.surnameError).toHaveText('Nevyžaduje sa špeciálny znak');
    }
  );

  test(
    'date of birth enforces the 18+ age gate (TC-REG-04)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      await register.openDobCalendar();

      // The calendar's own `maxDate` (today - 18y, see MatDatepicker's `max` prop) makes any more
      // recent date structurally unreachable — proven here via the disabled "Next month" control,
      // rather than by typing an under-18 date and expecting rejection: typing does not commit
      // through react-datepicker's `onChange` for this component (confirmed by direct exploration
      // against the running app — see CLAUDE.md → PART 2 → "Assumptions"), so it can't be used to
      // prove either the reject or the accept side of this gate.
      await expect(register.dobNextMonthButton).toBeDisabled();
      await expect(register.dobPrevMonthButton).toBeEnabled();

      // The default keyboard-focused day IS that boundary (today - 18y) and IS selectable.
      await register.selectOldestAllowedDob();
      await expect(register.dobInput).not.toHaveValue('');
    }
  );

  test(
    'invalid email format shows an error (TC-REG-05)',
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      await register.fillEmail('bad@');
      await expect(register.emailError).toHaveText('Zadajte platnú e-mailovú adresu');
    }
  );

  test(
    'submit is enabled only once the entire form is valid (TC-REG-06)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      await expect(register.submitButton).toBeDisabled();

      await register.fillRegistrationForm(buildValidRegistrationData());

      await expect(register.submitButton).toBeEnabled();
    }
  );

  test(
    'a valid submit shows the consent screen; Accept stays disabled until checked (TC-REG-07 / TC-REG-08)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();
      await register.fillRegistrationForm(buildValidRegistrationData());

      await register.submit();

      await expect(register.acceptCheckbox).toBeVisible();
      await expect(register.acceptSubmitButton).toBeDisabled();

      await register.acceptCheckbox.check();

      await expect(register.acceptSubmitButton).toBeEnabled();
    }
  );

  test(
    'accepting consent completes registration and navigates to Vouchers (TC-REG-09)',
    { tag: [TAGS.SMOKE, TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.unregistered.json`);
      await mockApi.mockFromFixture('**/registration/nootp', `${FIXTURES_DIR}/registration-nootp.success.json`);
      await mockApi.mockFromFixture('**/customer/update', `${FIXTURES_DIR}/customer-update.success.json`);

      const register = new RegisterPage(page);
      await register.goto();
      await register.fillRegistrationForm(buildValidRegistrationData());
      await register.submit();
      await register.acceptConsent();

      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('DASHBOARD_VOUCHERS')}$`));
    }
  );

  test(
    'an already-registered email redirects to Login with a toast (TC-REG-10)',
    { tag: [TAGS.REGRESSION] },
    async ({ page, mockApi }) => {
      await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.registered.json`);

      const register = new RegisterPage(page);
      await register.goto();
      await register.fillRegistrationForm(buildValidRegistrationData());
      await register.submit();
      await register.acceptConsent();

      await expectToast(page, 'Táto e-mailová adresa je už zaregistrovaná');
      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('LOGIN')}$`));
    }
  );

  test(
    "'Sign in instead' navigates to Login (TC-REG-11)",
    { tag: [TAGS.REGRESSION] },
    async ({ page }) => {
      const register = new RegisterPage(page);
      await register.goto();

      const login = await register.clickSignInInstead();

      await expect(page).toHaveURL(new RegExp(`${buildHashRoute('LOGIN')}$`));
      await expect(login.emailInput).toBeVisible();
    }
  );

  const salutationCases: Array<{ salutation: Salutation; expectedGender: string }> = [
    { salutation: 'MRS', expectedGender: 'Female' },
    { salutation: 'MR', expectedGender: 'Male' },
    { salutation: 'OTHER', expectedGender: 'Other' },
  ];

  for (const { salutation, expectedGender } of salutationCases) {
    test(
      `registration payload maps salutation ${salutation} to gender "${expectedGender}" (TC-REG-12 / TC-REG-13)`,
      { tag: [TAGS.REGRESSION] },
      async ({ page, mockApi }) => {
        await mockApi.mockFromFixture('**/v1/web/token/generate', `${FIXTURES_DIR}/token-generate.unregistered.json`);
        const registrationSuccessBody = JSON.parse(
          fs.readFileSync(`${FIXTURES_DIR}/registration-nootp.success.json`, 'utf-8')
        );
        const capture = await mockApi.mockAndCapture('**/registration/nootp', registrationSuccessBody);
        await mockApi.mockFromFixture('**/customer/update', `${FIXTURES_DIR}/customer-update.success.json`);

        const register = new RegisterPage(page);
        await register.goto();
        const data = buildValidRegistrationData(salutation);
        await register.fillRegistrationForm(data);
        await register.submit();
        await register.acceptConsent();

        await expect(page).toHaveURL(new RegExp(`${buildHashRoute('DASHBOARD_VOUCHERS')}$`));

        const captured = capture.last();
        expect(captured).toBeDefined();
        const [identity, profile] = captured!.postData as [RegistrationIdentityPayload, RegistrationProfilePayload, unknown];

        expect(identity.identifierValue).toBe(data.email.toLowerCase());
        expect(profile.profiles[0].firstName).toBe(data.firstName);
        expect(profile.profiles[0].lastName).toBe(data.surname);
        expect(profile.profiles[0].fields.salutation).toBe(salutation);
        expect(profile.extendedFields.gender).toBe(expectedGender);
        expect(profile.extendedFields.dob).toMatch(/^\d{2}-\d{2}-\d{4}$/);
      }
    );
  }
});
