const { expect } = require('@playwright/test');

class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.profileDropdown = page.locator('li.dropdown-user').first();
    this.logoutLink      = page.locator('a[href*="site/logout"]').first();
  }

  async verifyOnDashboard() {
    await expect(this.page).toHaveURL(/Dashboard/, { timeout: 30000 });
  }

  async waitForFullLoad() {
    await this.page.waitForLoadState('load');
  }

  async openProfileMenu() {
    await expect(this.profileDropdown).toBeVisible();
    await this.profileDropdown.click({ force: true });
    await this.page.waitForTimeout(1000);
  }

  async clickLogout() {
    await expect(this.logoutLink).toHaveCount(1);
    await this.logoutLink.click({ force: true });
  }

  async logout() {
    await this.openProfileMenu();
    await this.clickLogout();
  }

  async verifyLoggedOut() {
    await expect(this.page).toHaveURL(/login|logout/i, { timeout: 30000 });
  }
}

module.exports = { DashboardPage };
