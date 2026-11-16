import { test, expect } from '../fixtures/pageobjectfixture';
import { TEST_DATA } from 'test-data/testdata';

test("verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();

    await page.waitForTimeout(3000);
})

test("find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();

    await page.waitForTimeout(5000);
})

test("verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test.skip("logout from sauce demo", async ({ page, loginPage, productListPage, cartPage }) => {
    await expect(page.getByText('Open Menu', { exact: true })).toBeVisible();
    await page.getByText('Open Menu', { exact: true }).click();
    await expect(page.getByRole('button', { name: 'Logout', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Logout', exact: true }).click();
})