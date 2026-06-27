const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Logout from Dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  // Navigate directly to the dashboard (redirects to login if unauthenticated)
  await page.goto('https://books.kallcy.com/Dashboard', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  // Login
  await loginPage.login('shubhamhande@putitrightdone.com', 'Test@123', true);

  // Verify landing on Dashboard
  await dashboardPage.verifyOnDashboard();
  await dashboardPage.waitForFullLoad();

  // Logout and verify redirect
  await dashboardPage.logout();
  await dashboardPage.verifyLoggedOut();
});
