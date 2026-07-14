import { BasePage } from '../base/BasePage';
import { RegisterPage } from './RegisterPage';
import { LoginErrorPage } from './LoginErrorPage';

/**
 * `/​:region/​login` — email/password authentication entry point. See CLAUDE.md §3.2 and §8.1 for
 * the full field/validation/branching reference this page object is built from.
 */
export class LoginPage extends BasePage {
  readonly emailInput = this.page.getByTestId('login-email');
  readonly passwordInput = this.page.getByTestId('login-password');
  readonly passwordToggle = this.page.getByTestId('login-password-toggle');
  readonly submitButton = this.page.getByTestId('login-submit');
  readonly forgotPasswordLink = this.page.getByTestId('login-forgot');
  readonly notMemberLink = this.page.getByTestId('login-register');
  readonly facebookButton = this.page.getByTestId('social-facebook');

  // `MatInput`'s own `error` prop renders a `<span class="error">` inside its footer — scoping by
  // "the .matField that contains this input" isolates each field's message (same technique as
  // `RegisterPage`'s field-error locators).
  readonly emailError = this.page.locator('.matField').filter({ has: this.emailInput }).locator('.error');
  readonly passwordError = this.page.locator('.matField').filter({ has: this.passwordInput }).locator('.error');

  async goto(region?: string): Promise<void> {
    await this.gotoRoute('LOGIN', region);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /** Fills both fields via `.fill()` (sets the value directly — fine for most cases). Use
   * `typePasswordSlowly` instead when a test needs to exercise real keystroke handling (e.g. the
   * space-key block, TC-LOGIN-06). */
  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.submit();
  }

  /** Types the password character-by-character via real keydown events — required for TC-LOGIN-06
   * (the app blocks the space KEY at `onKeyDown`, which `.fill()` would not exercise). */
  async typePasswordSlowly(password: string): Promise<void> {
    await this.passwordInput.click();
    await this.passwordInput.pressSequentially(password);
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.passwordToggle.click();
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async clickNotMember(): Promise<RegisterPage> {
    await this.notMemberLink.click();
    return new RegisterPage(this.page);
  }

  /** Submits the form and follows the app's failure-branching to the shared error page (invalid
   * password / unregistered email / identifier mismatch / deletion pending all land here — see
   * CLAUDE.md §3.6). Callers still need to mock whichever backend response drives the specific
   * branch before calling this. */
  async submitExpectingErrorPage(): Promise<LoginErrorPage> {
    await this.submit();
    return new LoginErrorPage(this.page);
  }
}
