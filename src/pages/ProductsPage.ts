import { Page, expect } from '@playwright/test';

export class ProductsPage {

  constructor(private page: Page) {}

  // Add product
async addProduct(productName: string) {
  await this.page.locator('.inventory_item')
    .filter({ hasText: productName })
    .getByRole('button', { name: 'Add to cart' })
    .click();
}

  // async addProduct(productName: string) {
  //   await this.page
  //     .getByText(productName)
  //     .locator('..')
  //     .getByRole('button')
  //     .click();
  

  // Go to cart
  async goToCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  // Validate cart count
  async verifyCartCount(count: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(count);
  }

  // Change sorting Low -> High
  async sortLowToHigh() {
    await this.page
      .locator('[data-test="product-sort-container"]')
      .selectOption('lohi');
  }
// Remove product from inventory page
async removeProduct(productName: string) {

  const productCard = this.page
    .locator('.inventory_item')
    .filter({ hasText: productName });

  await productCard
    .getByRole('button', { name: /Remove/i })
    .click();
}

  // Verify sorting
  async verifyLowToHighSorting() {

    const prices = await this.page
      .locator('.inventory_item_price')
      .allTextContents();

    // Convert "$9.99" → 9.99
    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    // Create sorted copy
    const sorted = [...numericPrices].sort((a, b) => a - b);

    // Assertion
    expect(numericPrices).toEqual(sorted);
  }
}