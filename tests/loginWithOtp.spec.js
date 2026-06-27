const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { OtpLoginPage } = require('../pages/OtpLoginPage');

test('Login with OTP', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const otpLoginPage = new OtpLoginPage(page);

  await loginPage.goto();
  await loginPage.loginWithOtpText.click();

  await otpLoginPage.fillEmail('premesh.bhatkar94@gmail.com');
  await otpLoginPage.submitOtpRequest();
});
