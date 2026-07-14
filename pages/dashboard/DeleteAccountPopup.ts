import type { Page } from '@playwright/test';

/** The 2-step delete-account popup (CLAUDE.md §3.7 — `delete1` -> `delete2`). On step 2, both the
 * close (X) icon and the logo icon trigger `onLogout` (not a neutral close) — closing the "done"
 * screen always logs the user out, which is the behavior `close()` exercises here. */
export class DeleteAccountPopup {
  readonly yesButton = this.page.getByRole('button', { name: 'Yes, delete my account' });
  readonly notNowLink = this.page.getByText('Not now');
  readonly doneMessage = this.page.getByText(/account has been deleted/i);
  readonly closeButton = this.page.locator('.popup-div .close-section img');

  constructor(private readonly page: Page) {}

  async confirm(): Promise<void> {
    await this.yesButton.click();
  }

  async cancel(): Promise<void> {
    await this.notNowLink.click();
  }

  /** Closes the step-2 "done" screen — this always logs the member out (see class doc). */
  async closeAndLogout(): Promise<void> {
    await this.closeButton.first().click();
  }
}
