import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/page-objects/LoginPage';
import { InventoryPage } from '../src/page-objects/InventoryPage';
import { CartPage } from '../src/page-objects/ShopCartPage';
import { CheckoutPage } from '../src/page-objects/CheckoutPage';
import { config } from '../src/utils/env';
import { testData } from '../src/fixtures/test-data';

test.describe('Checkout Flow Test', () => {
  test('Verify order confirmation message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto(config.baseURL);
    await loginPage.login(testData.users.standard.username, testData.users.standard.password);

    // Add items
    await inventoryPage.addProductToCart('sauce-labs-backpack');

    // Go to cart
    await inventoryPage.shoppingCartLink.click();

    // Checkout
    await cartPage.checkoutBtn.click();
    await checkoutPage.fillUserInfo(
      testData.checkout.validInfo.firstName,
      testData.checkout.validInfo.lastName,
      testData.checkout.validInfo.postalCode
    );
    await checkoutPage.finishBtn.click();
    await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL(/.*\/checkout-complete.html$/);
  });
});
