const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Dashboard Year Validation', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();

    await loginPage.login(
        'shubhamhande@putitrightdone.com',
        'Test@123'
    );

    
    await page.waitForLoadState('domcontentloaded');

    try {
        await page.waitForLoadState('networkidle', {
            timeout: 10000
        });
    } catch (e) {
        
    }

    await dashboardPage.verifyDashboardLoaded();

    await dashboardPage.selectFinancialYear2025_26();

    await dashboardPage.selectFinancialYear2026_27();
});