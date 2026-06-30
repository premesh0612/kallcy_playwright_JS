const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CompanyPage } = require('../pages/CompanyPage');

test('Update Company Name', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const companyPage = new CompanyPage(page);

    await loginPage.goto();

    await loginPage.login(
        'shubhamhande@putitrightdone.com',
        'Test@123'
    );

    await companyPage.openCompaniesList();

    await companyPage.openFirstCompany();

    await companyPage.updateCompanyName('NewCompanyName.pvt.ltd');

    await companyPage.verifyCompanyNameUpdated('NewCompanyName.pvt.ltd');
});