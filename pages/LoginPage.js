const { expect } = require('@playwright/test');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput    = page.locator('#user-name');
    this.passwordInput    = page.locator('#id_password');
    this.rememberMeBox    = page.getByRole('checkbox', { name: 'Remember me' });
    this.loginButton      = page.getByRole('button', { name: 'Login' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.loginWithOtpText = page.getByText('Login with OTP', { exact: true });
    this.registerLink     = page.getByText('Register', { exact: true });
  }

  async goto() {
    await this.page.goto('https://accounting.kallcy.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  async gotoDashboardLogin() {
    await this.page.goto('https://books.kallcy.com/login', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  async login(email, password, rememberMe = false) {
    await this.usernameInput.click();
    await this.usernameInput.fill(email);
    await this.passwordInput.click();
    await this.passwordInput.fill(password);
    if (rememberMe) {
      await this.rememberMeBox.check();
    }
    await this.loginButton.click();
  }

  async verifyRedirectToDashboard() {
    await expect(this.page).toHaveURL(/Dashboard/, { timeout: 30000 });
  }
}

module.exports = { LoginPage };
