const { expect } = require('@playwright/test');

export class ProductPage {
    constructor(page) {
        this.page = page;
        this.baseUrl = 'https://mad-qa.pl/';
        this.partialUrl = 'products/';
        this.productTitle = this.page.getByRole('heading');
    }

    async checkPageId(id) {
        let expectedUrl = `${this.baseUrl}${this.partialUrl}${id}.html`;
        await expect(this.page).toHaveURL(expectedUrl);
    }

    async checkItemTitle(name) {
        const title = this.page.getByRole('heading', { name: name });
        await expect(title).toBeVisible();
    }

    async getCurrentPageUrl() {
        try {
            const url = await this.page.url();
            return url;
        } catch(error) {
            console.log('Błąd przy pobieraniu URL:', error);
            return '';
        }
    }

    async isOnProductPage() {
        const currentUrl = await this.getCurrentPageUrl();
        if(currentUrl.includes('products/')) {
            return true;
        } else {
            return false;
        }
    }

    async getTitleText() {
        const titleElement = this.productTitle.first();
        const titleText = await titleElement.textContent();
        return titleText;
    }

    async waitForPageLoad() {
        await expect(this.productTitle).toBeVisible();
    }
}

module.exports = { ProductPage };