import { test } from '../fixtures/authFixture';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { testUser } from '../utils/testData';

test('Checkout happy path', async ({ loggedInPage }) => {

  const products = new ProductsPage(loggedInPage);
  const checkout = new CheckoutPage(loggedInPage);

  // Add product
  await products.addProduct('Sauce Labs Backpack');

  // Go to cart
  await products.goToCart();

  // Checkout flow
  await checkout.clickCheckout();
  await checkout.fillCheckoutDetails(testUser);
  await checkout.clickContinue();

  // Verification
  await checkout.verifyOverviewPage();
});