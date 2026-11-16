import { TEST_DATA } from "test-data/testdata";
import { test, expect } from '../fixtures/pageobjectfixture'

test("login into sauce laps", async ({ page, loginPage }) => {
    await loginPage.openApplication();
    await loginPage.doLogin();
    await expect(page).toHaveURL(TEST_DATA.urls.inventory);
    await page.context().storageState({ path: 'auth/user.json' });
})