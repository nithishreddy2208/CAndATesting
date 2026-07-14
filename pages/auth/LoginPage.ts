import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { fillAndBlur } from '../../utils/actions/uiActions';
import { waitForUrlPattern } from '../../utils/wait/waitHelpers';

/**
 * Minimal login mechanics only — enough to authenticate ahead of the Dashboard/Points/Vouchers/
 * Unsubscribe specs this framework pass owns. Full Login-page coverage (validation, error-page
 * branches, social buttons) is a separate assigned module and out of scope here; do not extend
 * this class with that coverage without picking the Login module back up.
 */
export class LoginPage extends BasePage {
  readonly emailInput = this.page.getByTestId('login-email');
  readonly passwordInput = this.page.getByTestId('login-password');
  readonly submitButton = this.page.getByTestId('login-submit');

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('LOGIN', region);
  }

  /** Logs in and waits for the post-login redirect to Vouchers (the app's hardcoded landing
   * page — see CLAUDE.md §3.2). Throws (via the `waitForURL` timeout) if login didn't succeed. */
  async login(email: string, password: string): Promise<void> {
    await fillAndBlur(this.emailInput, email);
    await fillAndBlur(this.passwordInput, password);
    await this.submitButton.click();
    await waitForUrlPattern(this.page, /dashboard\/vouchers/);
  }
}
