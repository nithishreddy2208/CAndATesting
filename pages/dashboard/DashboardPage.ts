import type { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { NameEditForm } from './NameEditForm';
import { DobEditForm } from './DobEditForm';
import { EmailEditForm } from './EmailEditForm';
import { PasswordEditForm } from './PasswordEditForm';
import { DeleteAccountPopup } from './DeleteAccountPopup';
import { SignoutPopup } from './SignoutPopup';

/**
 * `src/pages/dashboard/DashboardPage.tsx` — profile home (CLAUDE.md §3.7). The app swaps an
 * internal `subpage`/`popup` state rather than navigating, so the 4 edit forms and several popups
 * below are returned as fresh objects bound to the *same* underlying `page`, not new page loads.
 *
 * Section locators are scoped via `.filter({ hasText })` on each section's unique heading text
 * (there are no `data-testid`s anywhere on this page) — see CLAUDE.md's automation notes on why
 * this suite fixes the `EN` region for all specs.
 */
export class DashboardPage extends BasePage {
  readonly header = new HeaderComponent(this.page);

  private readonly nameSection = this.page.locator('.section-div').filter({ hasText: 'My details' });
  private readonly dobSection = this.page.locator('.section-div').filter({ hasText: 'My date of birth' });
  private readonly emailSection = this.page.locator('.section-div').filter({ hasText: 'My email preferences' });
  private readonly passwordSection = this.page.locator('.section-div').filter({ hasText: 'My password' });
  private readonly accountSection = this.page.locator('.section-div').filter({ hasText: 'My account' });

  readonly nameEditLink = this.nameSection.getByText('change', { exact: true });
  readonly dobEditLink = this.dobSection.getByText('change', { exact: true });
  readonly emailEditLink = this.emailSection.getByText('change', { exact: true });
  readonly passwordEditLink = this.passwordSection.getByText('change', { exact: true });
  readonly deleteAccountLink = this.accountSection.getByText('delete', { exact: true });
  readonly deletePendingText = this.accountSection.getByText('Account deletion is being processed');

  readonly nameValue = this.nameSection.locator('.middle-section p.wordwrap');
  readonly dobValue = this.dobSection.locator('.middle-section p');
  readonly emailValue = this.emailSection.locator('.middle-section p.wordwrap');
  readonly subscribedText = this.emailSection.getByText(/subscribed to personalised messages/);
  readonly unsubscribedText = this.emailSection.getByText(/unsubscribed from personalised emails/);

  readonly membershipBarcode = this.page.locator('.membership-container .barcode-section.barcode svg');
  readonly appleWalletButton = this.page.locator('.membership-container .img-awallet img');
  readonly googleWalletButton = this.page.locator('.membership-container .img-gwallet img');

  /** Scoped to the base fields view specifically — the Sign-out confirmation popup mounts a
   * second "Sign out" button (`.popup-div`) alongside this one without unmounting it. */
  readonly signOutButton = this.page.locator('.section-list .btn-singout button');

  constructor(page: Page) {
    super(page);
  }

  async open(region?: string): Promise<void> {
    await this.goto('DASHBOARD', region);
  }

  async editName(): Promise<NameEditForm> {
    await this.nameEditLink.click();
    return new NameEditForm(this.page);
  }

  async editDob(): Promise<DobEditForm> {
    await this.dobEditLink.click();
    return new DobEditForm(this.page);
  }

  async editEmail(): Promise<EmailEditForm> {
    await this.emailEditLink.click();
    return new EmailEditForm(this.page);
  }

  async editPassword(): Promise<PasswordEditForm> {
    await this.passwordEditLink.click();
    return new PasswordEditForm(this.page);
  }

  async clickDeleteAccount(): Promise<DeleteAccountPopup> {
    await this.deleteAccountLink.click();
    return new DeleteAccountPopup(this.page);
  }

  async clickSignOut(): Promise<SignoutPopup> {
    await this.signOutButton.click();
    return new SignoutPopup(this.page);
  }
}
