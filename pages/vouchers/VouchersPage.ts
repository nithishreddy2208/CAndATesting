import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { CouponTermsPopup } from './CouponTermsPopup';
import { OnlineCouponPopup } from './OnlineCouponPopup';

/**
 * `src/pages/voucher/VouchersPage.tsx` — coupon browsing (CLAUDE.md §3.9). No `data-testid`s exist
 * on this page; coupon actions are looked up by their (locale-fixed-to-`EN`) accessible text and
 * indexed with `.nth()` since a member can have more than one visible coupon.
 */
export class VouchersPage extends BasePage {
  readonly header = new HeaderComponent(this.page);

  readonly greetingHeading = this.page.getByRole('heading', { name: /Hello .+!/ });
  readonly noCouponsText = this.page.getByText('No vouchers available');
  readonly couponBlocks = this.page.locator('.coupon-section');
  readonly copyCodeLinks = this.page.getByText('Copy this code');
  readonly tncLinks = this.page.getByText('Click here to view the offer terms & conditions');
  readonly onlineCtaLinks = this.page.getByText('Click here to get your online discount code');
  readonly membershipBarcode = this.page.locator('.section-2 .barcode-section.barcode svg');

  readonly goToPointsButton = this.page.getByRole('button', { name: 'Go to My points' });
  readonly goToShopLink = this.page.locator('.section-5 a[target="_blank"]');

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('DASHBOARD_VOUCHERS', region);
  }

  async clickCopyCode(index = 0): Promise<void> {
    await this.copyCodeLinks.nth(index).click();
  }

  async clickTnc(index = 0): Promise<CouponTermsPopup> {
    await this.tncLinks.nth(index).click();
    return new CouponTermsPopup(this.page);
  }

  async clickOnlineCta(index = 0): Promise<OnlineCouponPopup> {
    await this.onlineCtaLinks.nth(index).click();
    return new OnlineCouponPopup(this.page);
  }

  async clickGoToPoints(): Promise<void> {
    await this.goToPointsButton.click();
  }
}
