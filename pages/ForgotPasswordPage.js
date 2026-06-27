const { expect } = require('@playwright/test');

class ForgotPasswordPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput           = page.locator('#emailaddress');
    this.resetPasswordButton  = page.getByRole('button', { name: 'Reset Password' });
    this.activationLinkLabel  = page.locator('#activatationLinkId');
  }

  async fillEmail(email) {
    await this.emailInput.click();
    await this.emailInput.fill(email);
  }

  async submitResetPassword() {
    await this.resetPasswordButton.click();
  }

  async verifyActivationLinkSent() {
    await expect(this.activationLinkLabel).toContainText('Send Activation Link');
  }
}

module.exports = { ForgotPasswordPage };
