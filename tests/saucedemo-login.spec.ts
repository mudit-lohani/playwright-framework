import { test, expect } from '../fixtures/pageobjectfixture';
import { TEST_DATA } from 'test-data/testdata';

test("1-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("1-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("1-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("1-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("1-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("2-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("2-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("2-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("2-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("2-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("3-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("3-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("3-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("3-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("3-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("4-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("4-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("4-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("4-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("4-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("5-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("5-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("5-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("5-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("5-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("6-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("6-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("6-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("6-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("6-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("7-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("7-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("7-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("7-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("7-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("8-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("8-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("8-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("8-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("8-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("9-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("9-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("9-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("9-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("9-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("10-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("10-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("10-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("10-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("10-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("11-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("11-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("11-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("11-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("11-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("12-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("12-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("12-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("12-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("12-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("13-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("13-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("13-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("13-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("13-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("14-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("14-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("14-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("14-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("14-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})


test("15-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("15-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("15-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("15-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("15-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("16-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("16-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("16-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("16-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("16-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("17-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("17-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("17-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("17-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("17-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("18-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("18-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("18-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("18-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();
})

test("18-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
    await productListPage.addMostExpensiveItemToCart();

    cartPage.openCartPage();
    await expect(page).toHaveURL(TEST_DATA.urls.cart);
})

test("19-Verify inventory page with products coming", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.productHeading).toBeVisible();

})

test("19-product sorting from high to low", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await expect(productListPage.sortDropdown).toBeVisible();
    await productListPage.selectPriceHighToLow();
})

test("19-find and then add cheapest item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addCheapestItemToCart();
})

test("19-find and then add expensive item in the cart", async ({ page, loginPage, productListPage, cartPage }) => {

    await page.goto(TEST_DATA.urls.inventory);
    await productListPage.addMostExpensiveItemToCart();

})

test("19-verify cart page", async ({ page, loginPage, productListPage, cartPage }) => {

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