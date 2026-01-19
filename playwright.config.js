// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Where Playwright looks for tests
  testDir: './tests',

  // Run tests sequentially (good for booking flows)
  fullyParallel: false,
  workers: 1,

  // Fail build if test.only is left accidentally
  forbidOnly: !!process.env.CI,

  // Retry only in CI
  retries: process.env.CI ? 2 : 0,

  // HTML report
  reporter: 'html',

  use: {
    // ❌ REMOVE slowMo from config (put it in CLI if needed)
    // slowMo causes confusion sometimes
    slowMo: 500,
    browserName: 'chromium',
    headless: false,

    // Let browser decide viewport (fixes layout issues)
    viewport: null,

    launchOptions: {
      args: ['--start-maximized'],
    },

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
});
