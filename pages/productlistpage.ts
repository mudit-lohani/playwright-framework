import { Page, Locator } from '@playwright/test';

export class ProductListPage {
    readonly page: Page;
    readonly productHeading: Locator;
    readonly sortDropdown: Locator;
    readonly itemPrices: Locator;
    readonly addToCartButtons: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productHeading = page.getByText('Products', { exact: true });
        this.sortDropdown = page.locator('select.product_sort_container');
        this.itemPrices = page.locator('.pricebar .inventory_item_price');
        this.addToCartButtons = page.locator('.pricebar button');
    }

    async selectPriceHighToLow() {
        await this.sortDropdown.selectOption('Price (high to low)');
    }

    private async getParsedPrices(): Promise<number[]> {
        // Ensure at least one price is visible before grabbing all text contents
        await this.itemPrices.first().waitFor();
        const rawPrices = await this.itemPrices.allTextContents();
        return rawPrices.map((price) => parseFloat(price.replace('$', '').trim()));
    }

    async addCheapestItemToCart() {
        const prices = await this.getParsedPrices();
        const minPrice = Math.min(...prices);
        const minIndex = prices.indexOf(minPrice);
        await this.addToCartButtons.nth(minIndex).click();
    }

    async addMostExpensiveItemToCart() {
        const prices = await this.getParsedPrices();
        const maxPrice = Math.max(...prices);
        const maxIndex = prices.indexOf(maxPrice);
        await this.addToCartButtons.nth(maxIndex).click();
    }
}
