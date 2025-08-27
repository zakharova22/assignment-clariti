import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/page-objects/LoginPage';
import { InventoryPage } from '../src/page-objects/InventoryPage';
import { config } from '../src/utils/env';
import { testData } from '../src/fixtures/test-data';

test.describe('Login Test', () => {
  test('Verify successful navigation to the inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto(config.baseURL);
    await loginPage.login(testData.users.standard.username, testData.users.standard.password);

     // Verify successful navigation to inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    //  Verify we're on the inventory page by checking if the Products title is visible
    await expect(inventoryPage.productsHeader).toBeVisible();
  });
});
