import { test as base, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginpage';
import { ProductListPage } from '../pages/productlistpage';
import { CartPage } from '../pages/cartpage';

type myCustomFixtures = {
    loginPage: LoginPage,
    productListPage: ProductListPage,
    cartPage: CartPage;
}

export const test = base.extend<myCustomFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    productListPage: async ({ page }, use) => {
        await use(new ProductListPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    }
})

export { expect };