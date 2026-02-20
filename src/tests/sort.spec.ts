import { test } from '../fixtures/authFixture';
import { ProductsPage } from '../pages/ProductsPage';

test('Validate price sorting low to high', async ({ loggedInPage }) => {

  const products = new ProductsPage(loggedInPage);

  await products.sortLowToHigh();

  await products.verifyLowToHighSorting();
});