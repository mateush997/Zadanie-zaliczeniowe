// @ts-check
const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/main-page');
const { ProductPage } = require('../pages/product-page');
const { Cart } = require('../pages/cart');

// Lista produktów do testowania
const testProducts = [
    { name: 'Miecz Runiczny', id: 'p1' },
    { name: 'Eliksir Energii', id: 'p2' },
    { name: 'Peleryna Maskująca', id: 'p3' },
    { name: 'Mysz Gamingowa', id: 'p4' },
    { name: 'Klawiatura Mechaniczna', id: 'p5' },
    { name: 'Słuchawki Studyjne', id: 'p6' },
    { name: 'Notes QA', id: 'p7' },
    { name: 'Kubek Debuggera', id: 'p8' }
];


for (let i = 0; i < testProducts.length; i++) {
    test(`Zakup produktu: ${testProducts[i].name}`, async ({ page }) => {

        let mainPage = new MainPage(page);
        let productPage = new ProductPage(page);
        let cart = new Cart(page);
        await mainPage.goto();
        await expect(mainPage.productsGrid).toBeVisible();
        await mainPage.openProductByName(testProducts[i].name);
        await productPage.checkPageId(testProducts[i].id);
        await productPage.checkItemTitle(testProducts[i].name);
        await cart.addProductFromProductPageToCart();
        await cart.openCart();
        await cart.checkForProductInCart(testProducts[i].name);
        await cart.buyItemsInCart();
    });
}


test('Sprawdzenie czy strona główna się ładuje', async ({ page }) => {
    const mainPage = new MainPage(page);
    await mainPage.goto();
    const gridVisible = await mainPage.productsGrid.isVisible();
    expect(gridVisible).toBe(true);
});

//test dla pewności, zakładam, że miecz runiczny to popularny wybór dla dziecka na święta
test('Test zakupu Miecza Runicznego', async ({ page }) => {
    var mainPage = new MainPage(page);
    var productPage = new ProductPage(page);
    var cart = new Cart(page);
    await mainPage.goto();
    await expect(mainPage.productsGrid).toBeVisible();
    await mainPage.openProductByName('Miecz Runiczny');
    await productPage.checkPageId('p1');
    await productPage.checkItemTitle('Miecz Runiczny');
    await cart.addProductFromProductPageToCart();
    await cart.openCart();
    await cart.checkForProductInCart('Miecz Runiczny');
    await cart.buyItemsInCart();
});



