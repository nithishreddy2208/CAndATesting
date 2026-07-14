import type { Page } from '@playwright/test';

/** The 3-step unsubscribe confirmation popup opened from the Email edit form (CLAUDE.md §3.7 —
 * `unsubscribe1` -> `unsubscribe2` -> `unsubscribe3`). Steps 1 and 2 render the *same* accessible
 * button name ("Yes, unsubscribe") for different actions (advance vs. confirm) — re-querying the
 * same locator per click is correct here since Playwright locators are lazy. */
export class UnsubscribePopup {
  readonly yesButton = this.page.getByRole('button', { name: 'Yes, unsubscribe' });
  readonly notNowLink = this.page.getByText('Not now');
  readonly cancelButton = this.page.getByRole('button', { name: 'Cancel', exact: true });
  readonly doneMessage = this.page.getByText(/successfully unsubscribed/i);
  readonly closeButton = this.page.locator('.popup-div .close-section img');

  constructor(private readonly page: Page) {}

  /** Step 1 "Yes, unsubscribe" -> Step 2 "Yes, unsubscribe" (really confirm) -> Step 3 done. */
  async confirmBothSteps(): Promise<void> {
    await this.yesButton.click();
    await this.yesButton.click();
  }

  async cancelAtStepTwo(): Promise<void> {
    await this.cancelButton.click();
  }

  async close(): Promise<void> {
    await this.closeButton.first().click();
  }
}
