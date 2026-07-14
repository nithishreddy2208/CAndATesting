import type { Locator, Page } from '@playwright/test';

/**
 * The 6-digit `react-otp-input` popup rendered by three different flows (Reset Password, Dashboard
 * email-change, Dashboard password-change) with identical markup (`.otp-field input` boxes) but a
 * different confirm-button locator each time — the caller that opens the popup knows which one.
 * Shared here per pages/README.md's "shared popups used from >1 page belong in components/" rule.
 */
export class OtpPopup {
  readonly otpBoxes: Locator;
  readonly closeButton: Locator;

  constructor(private readonly page: Page, readonly confirmButton: Locator) {
    this.otpBoxes = page.locator('.otp-field input');
    this.closeButton = page.locator('.popup-div .close-section img');
  }

  /** Types one digit per box via real keystrokes (`pressSequentially`) since `react-otp-input`
   * advances focus per keydown — a single `.fill()` on the container would not distribute digits
   * across the 6 inputs correctly. */
  async enterOtp(otp: string): Promise<void> {
    const count = await this.otpBoxes.count();
    for (let i = 0; i < otp.length && i < count; i += 1) {
      await this.otpBoxes.nth(i).fill(otp[i]);
    }
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }

  async close(): Promise<void> {
    await this.closeButton.first().click();
  }
}
