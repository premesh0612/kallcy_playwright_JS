const { expect } = require('@playwright/test');

class RegisterPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.nameInput            = page.getByRole('textbox', { name: 'Name' });
    this.emailInput           = page.locator('#user_email_id');
    this.passwordInput        = page.getByRole('textbox', { name: 'Password', exact: true });
    this.confirmPasswordInput = page.locator('#conf_password');
    this.registerButton       = page.getByRole('button', { name: 'REGISTER' });
    this.passwordMatchAlert   = page.locator('#wrong_pass_alert');
  }

  async fillRegistrationForm({ name, email, password, confirmPassword }) {
    await this.nameInput.click();
    await this.nameInput.fill(name);

    await this.emailInput.click();
    await this.emailInput.fill(email);

    await this.passwordInput.click();
    await this.passwordInput.fill(password);

    // Must click the Confirm Password field to focus it before typing
    await this.page.getByRole('textbox', { name: 'Confirm Password' }).click();
    await this.confirmPasswordInput.pressSequentially(confirmPassword);
  }

  async verifyPasswordMatch() {
    await expect(this.passwordMatchAlert).toContainText('Password Matched');
  }

  async submitRegistration() {
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
