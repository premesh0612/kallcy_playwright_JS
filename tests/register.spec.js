const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');

test('Register', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.goto();
  await loginPage.registerLink.click();

  await registerPage.fillRegistrationForm({
    name: 'Premesh Bhatkar',
    email: 'premesh.bhatkar@gmail.com',
    password: 'Premesh@0612',
    confirmPassword: 'Premesh@0612',
  });

  await registerPage.verifyPasswordMatch();
  await registerPage.submitRegistration();
});
