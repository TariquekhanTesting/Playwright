
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,

  // Retry failed tests once
  retries: 1,
  workers: process.env.CI ? 1 : undefined,

  // Terminal and HTML reports
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: 'https://www.agoda.com/en-in/?utm_source=chatgpt.com#flights',

    // Capture debugging evidence
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    navigationTimeout: 60_000,
    actionTimeout: 15_000,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        viewport: null,
        permissions: [],
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
  ],
});
