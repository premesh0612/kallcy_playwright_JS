const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ForgotPasswordPage } = require('../pages/ForgotPasswordPage');

test('Forgot Password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const forgotPasswordPage = new ForgotPasswordPage(page);

  await loginPage.goto();
  await loginPage.forgotPasswordLink.click();

  await forgotPasswordPage.fillEmail('shubhamhande@putitrightdone.com');
  await forgotPasswordPage.submitResetPassword();
  await forgotPasswordPage.verifyActivationLinkSent();
});
