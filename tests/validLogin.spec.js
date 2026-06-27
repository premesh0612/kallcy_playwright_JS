const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Valid Login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoDashboardLogin();
  await loginPage.login('shubhamhande@putitrightdone.com', 'Test@123', true);
  await loginPage.verifyRedirectToDashboard();
});
