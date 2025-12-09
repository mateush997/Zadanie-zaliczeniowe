const { expect } = require('@playwright/test');

export class MainPage {
    constructor(page) {
        this.page = page;
        this.url = 'https://mad-qa.pl/';
        this.productsGrid = this.page.getByTestId('products-grid');
        this.productCard = this.page.locator('.product-card');
    }

    async goto() {
        await this.page.goto(this.url);
    }

    async openProductByName(name) {
        const product = this.productCard.getByText(name);
        await expect(product).toBeVisible();
        await product.click();
    }

    async getAllProducts() {
        try {
            const products = await this.productCard.count();
            return products;
        } catch(error) {
            console.log('Błąd przy pobieraniu produktów:', error);
            return 0;
        }
    }

    async isProductVisible(name) {
        const product = this.productCard.getByText(name);
        const isVisible = await product.isVisible();
        if(isVisible == true) {
            return true;
        } else {
            return false;
        }
    }

    async waitForPageLoad() {
        await expect(this.productsGrid).toBeVisible();
    }
}

module.exports = { MainPage };