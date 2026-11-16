import { Page, Locator, expect } from '@playwright/test'
import { TEST_DATA } from '../test-data/testdata'

export class LoginPage {
    page: Page;
    usernameField: Locator;
    passwordField: Locator;
    loginButtonField: Locator;
    swaplapsFieldVisible: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameField = page.getByPlaceholder('Username', { exact: true });
        this.passwordField = page.getByPlaceholder('Password', { exact: true });
        this.loginButtonField = page.getByRole('button', { name: 'Login', exact: true });
        this.swaplapsFieldVisible = page.getByText('Swag Labs', { exact: true });
    }

    async openApplication() {
        await this.page.goto('/');
    }

    async doLogin() {
        await this.usernameField.fill(TEST_DATA.user.username);
        await this.passwordField.fill(TEST_DATA.user.password);
        await this.loginButtonField.click();
    }

}