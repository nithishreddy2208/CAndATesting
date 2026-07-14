import type { Page } from '@playwright/test';
import { OtpPopup } from '../components/OtpPopup';
import { UnsubscribePopup } from './UnsubscribePopup';
import { SubscribePopup } from './SubscribePopup';

/** The email edit sub-view (CLAUDE.md §3.7/§8.6). Also surfaces the subscribe/unsubscribe entry
 * points inline (visible depending on current subscription state), and — on submit — opens the
 * email-change OTP popup. */
export class EmailEditForm {
  readonly newEmailInput = this.page.getByLabel('Enter the new email address');
  readonly changeButton = this.page.getByRole('button', { name: 'Change my email address' });
  readonly unsubscribeCta = this.page.getByText('click here to unsubscribe');
  readonly subscribeCta = this.page.getByText('click here to subscribe');
  readonly closeButton = this.page.locator('.update-section-div .header-section img');
  private readonly otpConfirmButton = this.page.getByRole('button', { name: 'Confirm one-time code' });

  constructor(private readonly page: Page) {}

  async fillNewEmail(value: string): Promise<void> {
    await this.newEmailInput.fill(value);
  }

  /** Submits the new email — the app opens an OTP popup on success (CLAUDE.md §3.7 "Change
   * Email"). Note the app's own persistence bug documented in CLAUDE.md's testing notes (TC-DASH-05):
   * the new email does not currently survive the flow on a real backend. */
  async submitChange(): Promise<OtpPopup> {
    await this.changeButton.click();
    return new OtpPopup(this.page, this.otpConfirmButton);
  }

  async clickUnsubscribe(): Promise<UnsubscribePopup> {
    await this.unsubscribeCta.click();
    return new UnsubscribePopup(this.page);
  }

  async clickSubscribe(): Promise<SubscribePopup> {
    await this.subscribeCta.click();
    return new SubscribePopup(this.page);
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
