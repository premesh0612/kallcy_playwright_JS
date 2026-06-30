const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Logout from Dashboard', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  
  await page.goto('https://books.kallcy.com/Dashboard', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  
  await loginPage.login(
    'shubhamhande@putitrightdone.com',
    'Test@123',
    true
  );

  
  await dashboardPage.verifyDashboardLoaded();

  
  await page.waitForTimeout(1000);

  
  await dashboardPage.logout();

  
  await dashboardPage.verifyLoggedOut();

});