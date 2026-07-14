import { expect, type Page } from '@playwright/test';
import { OtpPopup } from '../components/OtpPopup';
import { typeSlowly } from '../../utils/actions/uiActions';

/** The password edit sub-view (CLAUDE.md §3.7/§8.7): current + new + confirm, with a client-side
 * "new must differ from current" guard on top of the server's 1527 check, and a real-OTP-popup
 * finish that logs the member out. */
export class PasswordEditForm {
  readonly currentPasswordInput = this.page.getByLabel('Enter your current password');
  readonly newPasswordInput = this.page.getByLabel('Enter your new password');
  readonly confirmPasswordInput = this.page.getByLabel('Repeat your new password');
  readonly changeButton = this.page.getByRole('button', { name: 'Change password' });
  readonly sameAsCurrentError = this.page.getByText('You have already used this password, please create a new one');
  readonly closeButton = this.page.locator('.update-section-div .header-section img');
  private readonly otpConfirmButton = this.page.getByRole('button', { name: 'Confirm one-time code' });

  constructor(private readonly page: Page) {}

  async fillCurrentPassword(value: string): Promise<void> {
    await typeSlowly(this.currentPasswordInput, value);
  }

  /** Real keystrokes — the field blocks the space KEY at `onKeyDown`, not just via regex
   * (CLAUDE.md §12), so a `.fill()` would incorrectly bypass that check. */
  async fillNewPassword(value: string): Promise<void> {
    await typeSlowly(this.newPasswordInput, value);
  }

  /** The app gates this field with `readOnly={passwordInvalid}` (src/pages/dashboard/DashboardPage
   * .tsx) — it only becomes editable once the NEW-password field passes every rule. Wait for that
   * (otherwise keystrokes are silently dropped into a read-only input). The edit-footer membership
   * badge also visually overlaps this lower field — a cosmetic CSS overlap — so scroll it into view
   * and force the click past the overlay, then type real keystrokes (see fillNewPassword for why). */
  async fillConfirmPassword(value: string): Promise<void> {
    await expect(this.confirmPasswordInput).toBeEditable({ timeout: 10_000 });
    await this.confirmPasswordInput.scrollIntoViewIfNeeded();
    await this.confirmPasswordInput.click({ force: true });
    await this.confirmPasswordInput.pressSequentially(value, { delay: 30 });
  }

  async submitChange(): Promise<OtpPopup> {
    await this.changeButton.click();
    return new OtpPopup(this.page, this.otpConfirmButton);
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
