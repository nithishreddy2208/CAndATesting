import { BasePage } from '../base/BasePage';

/**
 * `/​:region/​login/​errorpage` — shared "why did my login/reset fail" landing page. Renders
 * exactly one of four states purely from `localStorage` flags a prior page set (see CLAUDE.md
 * §3.6/§9.5): there is no `data-testid` on the message/button since only one `.show-section` is
 * ever mounted at a time, so a plain structural locator is unambiguous.
 */
export class LoginErrorPage extends BasePage {
  readonly section = this.page.locator('.show-section');
  readonly message = this.page.locator('.show-section p');
  readonly actionButton = this.page.locator('.show-section button');

  async goto(region?: string): Promise<void> {
    await this.gotoRoute('LOGIN_ERROR', region);
  }

  async clickAction(): Promise<void> {
    await this.actionButton.click();
  }
}
