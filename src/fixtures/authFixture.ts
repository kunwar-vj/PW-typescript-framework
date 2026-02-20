import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import type { Page } from '@playwright/test';

type MyFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({
  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);

    await page.goto('/');
    await login.login('standard_user', 'secret_sauce');

    await use(page);
  },
});