import { Page, expect } from '@playwright/test';
import { CheckoutUser } from '../types/checkoutUser';

export class CheckoutPage {

  constructor(private page: Page) {}

  async clickCheckout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async fillCheckoutDetails(user: CheckoutUser) {
    await this.page.getByPlaceholder('First Name').fill(user.firstName);
    await this.page.getByPlaceholder('Last Name').fill(user.lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(user.postalCode);
  }

  async clickContinue() {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async verifyOverviewPage() {
    await expect(this.page).toHaveURL(/checkout-step-two/);
    await expect(this.page.getByText('Checkout: Overview')).toBeVisible();
  }
}