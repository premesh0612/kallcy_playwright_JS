const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { getExcelData } = require('../utils/excelUtils');

const data = getExcelData();

for (const user of data) {
  test(`Invalid Login - ${user.Email}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(user.Email, user.Password);
  });
}
