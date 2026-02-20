import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  // Test location
  testDir: './src/tests',
  // Retry failed tests
  retries: 2,
  // Parallel execution
  fullyParallel: true,
  // REPORTERS (HTML and ALLURE)
  reporter: [
    ['html', { outputFolder: 'reports', open: 'never' }],
    ['allure-playwright']
  ],
  use: {
    // Base URL
    baseURL: 'https://www.saucedemo.com',

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]
});