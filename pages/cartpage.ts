import { Page, Locator } from '@playwright/test'

export class CartPage {
    readonly page: Page;
    readonly shoppingCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.shoppingCartButton = page.getByRole('button', { name: /Cart, (empty|\d+)/i });
    }

    async openCartPage() {
        await this.shoppingCartButton.click();
    }

}