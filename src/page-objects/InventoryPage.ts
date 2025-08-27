import { BasePage } from './BasePage';
import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage extends BasePage {
  readonly productsHeader: Locator;
  readonly sortSelect: Locator;
  readonly shoppingCartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.productsHeader = page.locator('.header_secondary_container').getByText('Products');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async sortLowToHigh() {
    await this.sortSelect.selectOption('lohi');
  }

  async addProductToCart(productName: string): Promise<void> {
    const formattedName = productName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${formattedName}"]`).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const formattedName = productName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="remove-${formattedName}"]`).click();
  }

  async getAllPrices(): Promise<number[]> {
    const priceElements = await this.page.locator('.inventory_item_price').all();
    return Promise.all(
        priceElements.map(async (element) => {
            const priceText = await element.textContent() || '';
            return parseFloat(priceText.replace('$', ''));
        })
    );
}

async getProductNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
}

async verifyPricesInAscendingOrder(): Promise<void> {
    const prices = await this.getAllPrices();
    
    // Verify we have prices
    expect(prices.length).toBeGreaterThan(0);
    
    // Verify prices are in ascending order
    for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
}

async verifyProductOrder(expectedFirstProduct: string, expectedLastProduct: string): Promise<void> {
    const productNames = await this.getProductNames();
    expect(productNames[0]).toBe(expectedFirstProduct);
    expect(productNames[productNames.length - 1]).toBe(expectedLastProduct);
}
}
