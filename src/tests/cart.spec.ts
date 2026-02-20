import { test, expect } from '../fixtures/authFixture';
import { ProductsPage } from '../pages/ProductsPage';

test('Add two products to cart', async ({ loggedInPage }) => {

  const products = new ProductsPage(loggedInPage);

  await products.addProduct('Sauce Labs Backpack');
  await products.addProduct('Sauce Labs Bike Light');

  await products.goToCart();

  await products.verifyCartCount(2);
});