import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/page-objects/LoginPage';
import { InventoryPage } from '../src/page-objects/InventoryPage';
import { CartPage } from '../src/page-objects/ShopCartPage';
import { config } from '../src/utils/env';
import { testData } from '../src/fixtures/test-data';

test.describe('Add to Cart Test', () => {
  test('Verify the cart badge shows the correct item count', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto(config.baseURL);
    await loginPage.login(testData.users.standard.username, testData.users.standard.password);

    // Add products to cart
    await inventoryPage.addProductToCart('sauce labs backpack');
    await inventoryPage.addProductToCart('sauce labs bike light');

    // Verify the cart badge shows 2 items
    const cartBadge = inventoryPage.cartBadge;
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText('2');

    // Optional: Click cart to verify items are actually there
    await inventoryPage.shoppingCartLink.click();
    await expect(cartPage.cartItem).toHaveCount(2);

    // Verify specific items are in cart
    await expect(cartPage.cartItem.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.cartItem.getByText('Sauce Labs Bike Light')).toBeVisible();
  });
});
