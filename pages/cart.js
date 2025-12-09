const { expect } = require('@playwright/test');

export class Cart {
    constructor(page) {
        this.page = page;
        this.addToCartButton = this.page.getByRole('button', { name: 'Dodaj do koszyka' });
        this.successToast = this.page.locator('.toast-success');
        this.openCartButton = this.page.getByTestId('cart-button');
        this.cartPanel = this.page.getByTestId('cart-panel');
        this.listOfProductsInCart = this.page.getByTestId('cart-list');
        this.buyButton = this.page.getByTestId('cart-buy');
    }

    async addProductFromProductPageToCart() {
        await this.addToCartButton.click();
        await expect(this.successToast).toBeVisible();
    }

    async openCart() {
        await this.openCartButton.click();
        await expect(this.cartPanel).toBeVisible();
    }

    async checkForProductInCart(name) {
        const productExists = await this.listOfProductsInCart.textContent();
        if(productExists.includes(name)) {
            await expect(this.listOfProductsInCart).toContainText(name);
        } else {
            throw new Error(`Produkt ${name} nie został znaleziony w koszyku`);
        }
    }

    async buyItemsInCart() {
        await this.buyButton.click();
        let successMessage = this.successToast.getByText('sukces');
        await expect(successMessage).toBeVisible();
        await expect(this.cartPanel).not.toBeVisible();
    }

    async getCartItemsCount() {
        try {
            const items = await this.listOfProductsInCart.locator('li').count();
            return items;
        } catch(error) {
            console.log('Błąd przy liczeniu produktów:', error);
            return 0;
        }
    }

    async isCartEmpty() {
        const itemsCount = await this.getCartItemsCount();
        if(itemsCount == 0) {
            return true;
        } else {
            return false;
        }
    }
}

module.exports = { Cart };