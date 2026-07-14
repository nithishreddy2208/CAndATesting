import type { Page } from '@playwright/test';

/** The per-coupon T&C popup (CMS `metadata` HTML per CLAUDE.md §9.1/§3.9). Shared markup
 * (`.tnc-popup`) with the Points "how it works" popup, but a distinct back-button label, so this
 * stays its own class rather than a generic shared component. */
export class CouponTermsPopup {
  readonly content = this.page.locator('.tnc-popup .text-section.dynamictxt');
  readonly backButton = this.page.getByRole('button', { name: 'Back to My vouchers' });

  constructor(private readonly page: Page) {}

  async close(): Promise<void> {
    await this.backButton.click();
  }
}
