import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/page-objects/LoginPage';
import { InventoryPage } from '../src/page-objects/InventoryPage';
import { config } from '../src/utils/env';
import { testData } from '../src/fixtures/test-data';

test.describe('Product Sorting Test', () => {
  test('Verify prices appear in ascending order', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto(config.baseURL);
    await loginPage.login(testData.users.standard.username, testData.users.standard.password);

    // Sort products by price (low to high)
    await inventoryPage.sortLowToHigh();
    
    // Verify sorting
    await inventoryPage.verifyPricesInAscendingOrder();
    
    // Verify specific product order
    await inventoryPage.verifyProductOrder(
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket'
    );
});
});
