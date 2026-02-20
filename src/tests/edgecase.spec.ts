import { test } from '../fixtures/authFixture';
import { expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('Remove item updates cart correctly', async ({ loggedInPage }) => {

  const products = new ProductsPage(loggedInPage);

  // Add product
  await products.addProduct('Sauce Labs Backpack');

  // Remove same product
  await products.removeProduct('Sauce Labs Backpack');

  // Verify cart badge removed
  await expect(
    loggedInPage.locator('.shopping_cart_badge')
  ).toHaveCount(0);

});