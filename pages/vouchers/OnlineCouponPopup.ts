import type { Page } from '@playwright/test';
import { CouponTermsPopup } from './CouponTermsPopup';

/** Shown when an offline coupon's paired online code is clicked (CLAUDE.md §3.9) — lets the member
 * switch to viewing/copying the online code instead of the barcode. Scoped to
 * `.onlineclickcoupon-popup` since its "Copy this code"/T&C labels duplicate the underlying
 * `CouponBlock`'s own labels, which remain mounted behind this popup. */
export class OnlineCouponPopup {
  private readonly root = this.page.locator('.onlineclickcoupon-popup');
  readonly code = this.root.locator('.coupcode');
  readonly copyCodeLink = this.root.getByText('Copy this code');
  readonly switchToOfflineLink = this.root.getByText('Click here to view the in-store discount barcode');
  readonly tncLink = this.root.getByText('Click here to view the offer terms & conditions');

  constructor(private readonly page: Page) {}

  async copyCode(): Promise<void> {
    await this.copyCodeLink.click();
  }

  async switchToOffline(): Promise<void> {
    await this.switchToOfflineLink.click();
  }

  async clickTnc(): Promise<CouponTermsPopup> {
    await this.tncLink.click();
    return new CouponTermsPopup(this.page);
  }
}
