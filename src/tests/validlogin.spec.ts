import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests', () => {

   test('Invalid user login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('wrong_user', 'wrong_pass');

    await expect(await login.getErrorText())
      .toContainText('Epic sadface');
  });

});