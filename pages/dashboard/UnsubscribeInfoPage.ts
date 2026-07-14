import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';

/**
 * `src/pages/unsubscribeinfopage/UnsubscribeInfoPage.tsx` — standalone subscription-state landing
 * page (CLAUDE.md §3.10). No in-app link reaches it; it's a direct-URL destination (intended as the
 * target of an external unsubscribe-link email). Still behind `AfterLoginLayout`'s auth guard.
 * Renders one of three states — `unknown` (no content besides the Back button), `subscribed`,
 * `unsubscribed` — driven entirely by the member's current `customer/get/subscription` response.
 */
export class UnsubscribeInfoPage extends BasePage {
  readonly leftTitle = this.page.getByRole('heading', { name: "We're sorry to see you go!" });
  readonly backTitle = this.page.getByRole('heading', { name: 'Good to see you back!' });
  readonly backButton = this.page.getByRole('button', { name: 'Back', exact: true });

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('DASHBOARD_UNSUBSCRIBE', region);
  }

  async clickBack(): Promise<void> {
    await this.backButton.click();
  }
}
