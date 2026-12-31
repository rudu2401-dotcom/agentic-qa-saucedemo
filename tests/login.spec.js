
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./Pages/LoginPages');
const loginData = require('./test-data/loginData.json');

test.describe('SauceDemo Login Tests', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.open();
    });

   
loginData.forEach((data) => {

  test(data.testName, async ({ page }) => {

    await loginPage.login(data.username, data.password);

    if (data.expectedResult === 'success') {

      await expect(page).toHaveURL(/inventory.html/);

    } else {

      await expect(loginPage.errorMessage).toBeVisible();

    }

  });

});
});
