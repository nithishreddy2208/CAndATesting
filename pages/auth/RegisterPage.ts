import { BasePage } from '../base/BasePage';
import { LoginPage } from './LoginPage';
import { selectRadioByValue } from '../../utils/actions/uiActions';

export type Salutation = 'MRS' | 'MR' | 'OTHER';

export interface RegistrationFormData {
  salutation: Salutation;
  email: string;
  firstName: string;
  surname: string;
  password: string;
}

/**
 * `/​:region/​register` — new-member sign-up. Modeled as ONE class covering both of the app's two
 * screens (form → consent), matching the component's own single-page, state-swapped
 * implementation (see CLAUDE.md §3.3) rather than splitting into two page objects for what is,
 * from the user's perspective, one continuous flow.
 */
export class RegisterPage extends BasePage {
  // Screen 1 — registration form
  readonly emailInput = this.page.getByTestId('register-email');
  readonly firstnameInput = this.page.getByTestId('register-firstname');
  readonly surnameInput = this.page.getByTestId('register-surname');
  readonly dobInput = this.page.getByTestId('register-dob');
  readonly passwordInput = this.page.getByTestId('register-password');
  readonly submitButton = this.page.getByTestId('register-submit');
  /** No `data-testid` in the app (see CLAUDE.md → PART 2 → "Assumptions") — scoped to its
   * container section, which holds exactly one button. */
  readonly signInInsteadButton = this.page.locator('.section-6 button');
  readonly facebookButton = this.page.getByTestId('social-facebook');

  // Screen 2 — consent ("almost done")
  readonly acceptCheckbox = this.page.getByTestId('register-accept');
  readonly acceptSubmitButton = this.page.getByTestId('register-accept-submit');

  // Field-level validation errors. Each field's `<span class="error">` renders inside the same
  // `.matField` wrapper as its input (see RegisterPage.tsx), so scoping by "the .matField that
  // contains this input" reliably isolates one field's error(s) from the others without needing a
  // dedicated data-testid on every error span.
  readonly emailError = this.page.locator('.matField').filter({ has: this.emailInput }).locator('.error');
  readonly firstnameError = this.page.locator('.matField').filter({ has: this.firstnameInput }).locator('.error');
  readonly surnameError = this.page.locator('.matField').filter({ has: this.surnameInput }).locator('.error');
  readonly dobError = this.page.locator('.matField').filter({ has: this.dobInput }).locator('.error');
  /** The password field can show several rule violations at once (min length, upper/lower/digit,
   * no-space) — this resolves to all of them; use `.count()`/`allTextContents()` to inspect. */
  readonly passwordErrors = this.page.locator('.matField').filter({ has: this.passwordInput }).locator('.error');

  // The calendar's custom header (see `src/components/MatDatepicker.tsx`) — used to prove the 18+
  // age gate structurally (TC-REG-04) rather than by typing an out-of-range date into it.
  readonly dobNextMonthButton = this.page.getByRole('button', { name: 'Next month' });
  readonly dobPrevMonthButton = this.page.getByRole('button', { name: 'Previous month' });
  readonly dobKeyboardSelectedDay = this.page.locator('.react-datepicker__day--keyboard-selected');

  async goto(region?: string): Promise<void> {
    await this.gotoRoute('REGISTER', region);
  }

  async selectSalutation(value: Salutation): Promise<void> {
    // The salutation radios have no data-testid; `.radio-option` is the group's container class
    // in the app's markup (see RegisterPage.tsx), reused here via the shared uiActions helper.
    await selectRadioByValue(this.page, '.radio-option', value);
  }

  /** Fills and blurs — the app's own email/first-name/surname errors only render once the field
   * is `touched` (blurred at least once; see `register.validation` conditions in RegisterPage.tsx),
   * so every fill method here blurs immediately rather than leaving that to each caller. */
  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.emailInput.blur();
  }

  async fillFirstName(firstName: string): Promise<void> {
    await this.firstnameInput.fill(firstName);
    await this.firstnameInput.blur();
  }

  async fillSurname(surname: string): Promise<void> {
    await this.surnameInput.fill(surname);
    await this.surnameInput.blur();
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /** Opens the DOB calendar without selecting anything — used to inspect its state (e.g. the
   * disabled "Next month" control, TC-REG-04) before deciding what to do next. */
  async openDobCalendar(): Promise<void> {
    await this.dobInput.click();
    await this.dobKeyboardSelectedDay.waitFor({ state: 'visible' });
  }

  /**
   * Selects the DOB calendar's default keyboard-focused day via Enter, i.e. the newest date the
   * `maxDate` restriction (`today - 18y`, see `MatDatepicker`'s `max` prop) allows — the boundary
   * of the 18+ age gate itself, and therefore always a valid, accepted date of birth.
   *
   * This is the only interaction confirmed to actually reach react-datepicker's `onChange` (and
   * so `react-hook-form`'s controlled `dob` value) for this component: typing directly into its
   * `customInput` updates the visible text but never fires `onChange` here, so the field's real
   * (react-hook-form) value never updates and the form silently never becomes valid — confirmed
   * by direct exploration against the running app. See CLAUDE.md → PART 2 → "Assumptions".
   */
  async selectOldestAllowedDob(): Promise<void> {
    await this.openDobCalendar();
    await this.page.keyboard.press('Enter');
  }

  async fillRegistrationForm(data: RegistrationFormData): Promise<void> {
    await this.selectSalutation(data.salutation);
    await this.fillEmail(data.email);
    await this.fillFirstName(data.firstName);
    await this.fillSurname(data.surname);
    await this.selectOldestAllowedDob();
    await this.fillPassword(data.password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  /** Ticks the consent checkbox and clicks Accept, completing registration. The app's own
   * "please accept" inline-warning branch is unreachable via real UI interaction — the Accept
   * button stays `disabled` until the checkbox is ticked (confirmed in the manual test run, see
   * CLAUDE.md → PART 2 → "Assumptions") — so there is no `acceptWithoutConsent()` method here. */
  async acceptConsent(): Promise<void> {
    await this.acceptCheckbox.check();
    await this.acceptSubmitButton.click();
  }

  async clickSignInInstead(): Promise<LoginPage> {
    await this.signInInsteadButton.click();
    return new LoginPage(this.page);
  }
}
