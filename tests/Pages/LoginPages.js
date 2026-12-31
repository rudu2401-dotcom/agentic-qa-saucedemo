
const { expect } = require('@playwright/test');
class LoginPage {

    constructor(page) {
        this.page = page;

        this.username = page.locator('[data-test="username"]');
        this.password = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async open() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

async logout() {
    await this.page.locator('#react-burger-menu-btn').click();

    await this.page.locator('#logout_sidebar_link').click();
}

async verifyLogout() {
    await this.page.locator('[data-test="login-button"]')
        .waitFor({ state: 'visible' });
}

async getErrorMessage() {
    return await this.page.locator('[data-test="error"]').textContent();
}

async verifyLoginError(expectedMessage) {
    await expect(
        this.page.locator('[data-test="error"]')
    ).toContainText(expectedMessage);
}

}

module.exports = { LoginPage };
