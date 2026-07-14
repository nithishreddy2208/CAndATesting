import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { HowItWorksPopup } from './HowItWorksPopup';

/**
 * `src/pages/points/PointsPage.tsx` — balance + ledger history (CLAUDE.md §3.8). No `data-testid`s
 * exist on this page; "Points history" is used as both an `<h1>` heading AND the show-history
 * button's accessible name, so locators here are role-scoped (`getByRole('button', ...)`) rather
 * than text-scoped to stay unambiguous.
 */
export class PointsPage extends BasePage {
  readonly header = new HeaderComponent(this.page);

  readonly balanceHeading = this.page.getByRole('heading', { name: /You have \d+ points/ });
  readonly membershipStartedText = this.page.getByText(/Membership started:/);
  readonly historyEmptyText = this.page.getByText('Your points history is not available');
  readonly ledgerEntries = this.page.locator('.point-legder-list');
  readonly dealSection = this.page.locator('.section-3.dynamictxt');

  readonly showHistoryButton = this.page.getByRole('button', { name: 'Points history' });
  readonly goToVouchersButton = this.page.getByRole('button', { name: 'Go to My vouchers' });
  readonly moreInfoButton = this.page.getByRole('button', { name: 'More info' });
  readonly startShoppingLink = this.page.locator('.section-5 a[target="_blank"]');

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('DASHBOARD_POINTS', region);
  }

  /** First click expands the ledger container (`showAll`); each click after that fetches and
   * appends the next page (CLAUDE.md §3.8 "Notable branching"). Call once per click needed. */
  async clickShowHistory(): Promise<void> {
    await this.showHistoryButton.click();
  }

  async clickGoToVouchers(): Promise<void> {
    await this.goToVouchersButton.click();
  }

  async clickMoreInfo(): Promise<HowItWorksPopup> {
    await this.moreInfoButton.click();
    return new HowItWorksPopup(this.page);
  }
}
