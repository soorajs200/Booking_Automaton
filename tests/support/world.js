import { setWorldConstructor } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

class World {
  async init() {
    this.browser = await chromium.launch({
      headless: false,   // 👈 REQUIRED for UI
      slowMo: 300        // 👈 makes actions visible
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async close() {
    await this.browser.close();
  }
}

setWorldConstructor(World);
