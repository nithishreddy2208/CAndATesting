import type { Page } from '@playwright/test';

/** The "how it works" T&C popup on the Points page — CMS-driven HTML (`dangerouslySetInnerHTML`),
 * see CLAUDE.md §9.1 for why fixtures should mock this content rather than depend on live CMS copy. */
export class HowItWorksPopup {
  readonly content = this.page.locator('.tnc-popup .text-section.dynamictxt');
  readonly backButton = this.page.getByRole('button', { name: 'Back to My points' });

  constructor(private readonly page: Page) {}

  async close(): Promise<void> {
    await this.backButton.click();
  }
}
