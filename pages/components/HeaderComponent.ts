import type { Page } from '@playwright/test';

/**
 * The persistent authenticated nav bar (`src/components/Header.tsx`), present on Dashboard, Points
 * and Vouchers. Held by reference from each of those page objects (composition, not inheritance —
 * see CLAUDE.md → "Page Object Model Strategy") rather than duplicating its locators three times.
 *
 * Nav item copy is not `data-testid`-tagged; text-based locators assume the suite runs against the
 * `EN` region (see `test-data/regions/README.md` — an explicit assumption documented there and in
 * CLAUDE.md, not a framework default).
 */
export class HeaderComponent {
  constructor(private readonly page: Page) {}

  private navItem(label: string) {
    return this.page.locator('.nav-right .img-icons').filter({ hasText: label });
  }

  async goToVouchers(): Promise<void> {
    await this.navItem('My vouchers').click();
  }

  async goToPoints(): Promise<void> {
    await this.navItem('My points').click();
  }

  async goToAccount(): Promise<void> {
    await this.navItem('My account').click();
  }

  isActive(label: 'My vouchers' | 'My points' | 'My account') {
    return this.navItem(label).and(this.page.locator('.boldtext'));
  }
}
