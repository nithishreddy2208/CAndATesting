import type { Page } from '@playwright/test';

/** The sign-out confirmation popup. Unlike Unsubscribe (which has a true Cancel), every dismissal
 * path here — the "Sign out" button, and the close/logo icons — logs the member out (CLAUDE.md
 * §3.7/§10 "Dashboard — Sign Out": "there is no neutral cancel path on this particular popup").
 * Scoped to `.popup-div` because the base Dashboard view's own "Sign out" button remains mounted
 * underneath this popup (`subpage` doesn't change when the popup opens). */
export class SignoutPopup {
  readonly confirmButton = this.page.locator('.popup-div').getByRole('button', { name: 'Sign out', exact: true });
  readonly closeButton = this.page.locator('.popup-div .close-section img');

  constructor(private readonly page: Page) {}

  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }

  async closeAndLogout(): Promise<void> {
    await this.closeButton.first().click();
  }
}
