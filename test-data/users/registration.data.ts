import type { RegistrationFormData, Salutation } from '../../pages/auth/RegisterPage';
import { randomEmail } from '../../utils/common/helpers';

/** Builds a fully valid, unique registration payload for a given salutation — reused across the
 * "submit enables", "consent screen", "successful registration", and "payload verification"
 * specs so they don't each hand-roll their own form data. A fresh, random email keeps every test
 * run independent (no collisions with a previous run's "already registered" state); the name
 * fields are fixed, letters-only literals — the app's name validator rejects any digit (see
 * `src/utils/validators.ts` → `nameValidatorFactory`), so a digit-bearing random suffix here would
 * silently make the "valid" fixture invalid.
 *
 * There is no `dob` field: `RegisterPage.fillRegistrationForm()` always sets the date of birth
 * itself, via the DOB calendar's own default (boundary) selectable day — see
 * `RegisterPage.selectOldestAllowedDob()` for why an arbitrary typed DOB isn't a reliable option
 * for this component. */
export function buildValidRegistrationData(salutation: Salutation = 'MRS'): RegistrationFormData {
  return {
    salutation,
    email: randomEmail('qa.register'),
    firstName: 'Anna',
    surname: 'Tester',
    password: 'Demo@1234',
  };
}
