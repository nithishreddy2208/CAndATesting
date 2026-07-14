import { BasePage } from '../base/BasePage';
import { LoginPage } from '../auth/LoginPage';
import { RegisterPage } from '../auth/RegisterPage';

/**
 * `/​:region/​home` — the public marketing landing page. Fully static (no APIs), see CLAUDE.md
 * §3.1. Neither CTA button carries a `data-testid` in the app today, so these locators are scoped
 * to their known structural section instead of matching on locale-specific button text (which
 * would tie this page object to one region's copy) — see `getByRole` note in CLAUDE.md → PART 2
 * → "Assumptions".
 */
export class HomePage extends BasePage {
  readonly welcomeHeading = this.page.locator('.section-1 h1');
  readonly benefitItems = this.page.locator('.section-2 .benefit-section');
  readonly joinNowButton = this.page.locator('.section-3').getByRole('button');
  readonly signInButton = this.page.locator('.section-4').getByRole('button');

  async goto(region?: string): Promise<void> {
    await this.gotoRoute('HOME', region);
  }

  async clickJoinNow(): Promise<RegisterPage> {
    await this.joinNowButton.click();
    return new RegisterPage(this.page);
  }

  async clickSignIn(): Promise<LoginPage> {
    await this.signInButton.click();
    return new LoginPage(this.page);
  }
}
