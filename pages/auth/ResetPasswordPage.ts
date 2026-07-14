import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { OtpPopup } from '../components/OtpPopup';
import { fillAndBlur, typeSlowly } from '../../utils/actions/uiActions';

/** `src/pages/resetpassword/ResetPasswordPage.tsx` — self-service reset (email + new password +
 * confirm) followed by a 6-digit OTP popup. See CLAUDE.md §3.4 / §8.3 for validation rules. */
export class ResetPasswordPage extends BasePage {
  readonly emailInput = this.page.getByTestId('reset-email');
  readonly passwordInput = this.page.getByTestId('reset-password');
  readonly confirmPasswordInput = this.page.getByTestId('reset-confirm-password');
  readonly submitButton = this.page.getByTestId('reset-submit');
  private readonly otpConfirmButton = this.page.getByTestId('reset-otp-submit');

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('LOGIN_RESET_PASSWORD', region);
  }

  /** Uses real keystrokes (not `.fill()`) so the app's `onKeyDown` space-blocking behavior and the
   * confirm-password field's live `readOnly` gating (see CLAUDE.md §12) are exercised faithfully. */
  async fillNewPassword(password: string): Promise<void> {
    await typeSlowly(this.passwordInput, password);
  }

  /** The confirm-password mismatch error is gated on `touchedFields.confirm_password` (see
   * `ResetPasswordPage.tsx`), so — unlike the new-password field, which also reacts to `dirty` —
   * this field needs an explicit blur before the error becomes visible. */
  async fillConfirmPassword(password: string): Promise<void> {
    await typeSlowly(this.confirmPasswordInput, password);
    await this.confirmPasswordInput.blur();
  }

  async fillEmail(email: string): Promise<void> {
    await fillAndBlur(this.emailInput, email);
  }

  /** Fills all three fields and submits. Returns the OTP popup object — callers on the happy path
   * should await `page.getByTestId('reset-otp-submit')`'s enclosing popup becoming visible via the
   * returned object's own locators before interacting further. */
  async submit(email: string, newPassword: string, confirmPassword: string): Promise<OtpPopup> {
    await this.fillEmail(email);
    await this.fillNewPassword(newPassword);
    await this.fillConfirmPassword(confirmPassword);
    await this.submitButton.click();
    return new OtpPopup(this.page, this.otpConfirmButton);
  }
}
