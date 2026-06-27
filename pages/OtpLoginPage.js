class OtpLoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput   = page.getByRole('textbox', { name: 'Enter your email' });
    this.sendOtpButton = page.getByRole('button', { name: 'Send OTP' });
  }

  async fillEmail(email) {
    await this.emailInput.click();
    await this.emailInput.fill(email);
  }

  async submitOtpRequest() {
    await this.sendOtpButton.click();
  }
}

module.exports = { OtpLoginPage };
