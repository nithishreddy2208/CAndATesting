import type { Page } from '@playwright/test';

/** The 2-step subscribe confirmation popup opened from the Email edit form (CLAUDE.md §3.7 —
 * `subscribe2` -> `subscribe3`), shown only while the member is currently unsubscribed. */
export class SubscribePopup {
  readonly yesButton = this.page.getByRole('button', { name: 'Yes, subscribe' });
  readonly cancelButton = this.page.getByRole('button', { name: 'Cancel', exact: true });
  readonly doneMessage = this.page.getByText('Glad to see you back!');
  readonly closeButton = this.page.locator('.popup-div .close-section img');

  constructor(private readonly page: Page) {}

  async confirm(): Promise<void> {
    await this.yesButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async close(): Promise<void> {
    await this.closeButton.first().click();
  }
}
