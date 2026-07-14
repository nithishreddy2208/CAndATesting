import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';

/** `src/pages/passwordupdate/PasswordUpdatePage.tsx` — static confirmation screen shown after a
 * successful password reset (CLAUDE.md §3.5). Purely presentational; reachable by direct URL for
 * an isolated spec, or as the end of the Reset Password + OTP flow. */
export class PasswordUpdatePage extends BasePage {
  readonly signInButton = this.page.getByTestId('passwordupdate-login');

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('LOGIN_PASSWORD_UPDATE', region);
  }

  async signIn(): Promise<void> {
    await this.signInButton.click();
  }
}
