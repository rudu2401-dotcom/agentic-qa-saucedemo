
const { test, expect } = require('@playwright/test');

test('SauceDemo - Valid Login', async ({ page }) => {

    // Step 1: Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter valid username
    await page.locator('[data-test="username"]').fill('standard_user');

    // Step 3: Enter valid password
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // Step 4: Click Login
    await page.locator('[data-test="login-button"]').click();

    // Step 5: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 6: Verify Products heading
    await expect(
        page.getByText('Products', { exact: true })
    ).toBeVisible();

});

test('SauceDemo - Invalid Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]')
        .fill('standard_user');

    await page.locator('[data-test="password"]')
        .fill('wrong_password');

    await page.locator('[data-test="login-button"]').click();

    // Verify error message
    await expect(
        page.locator('[data-test="error"]')
    ).toContainText(
        'Username and password do not match'
    );

});

test('SauceDemo - Invalid Username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]')
        .fill('invalid_user');

    await page.locator('[data-test="password"]')
        .fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText(
        'Username and password do not match'
    );

});

test('SauceDemo - Invalid Username and Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]')
        .fill('wrong_user');

    await page.locator('[data-test="password"]')
        .fill('wrong_password');

    await page.locator('[data-test="login-button"]').click();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('Username and password do not match');

});

const loginData = [
    {
        username: 'invalid_user1',
        password: 'wrong123'
    },
    {
        username: 'invalid_user2',
        password: 'wrong456'
    },
    {
        username: 'wrong_user',
        password: 'secret123'
    }
];

for (const data of loginData) {

    test(`Invalid login: ${data.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill(data.username);

        await page.locator('[data-test="password"]')
            .fill(data.password);

        await page.locator('[data-test="login-button"]').click();

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Username and password do not match');

    });

}


