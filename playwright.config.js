const { defineConfig } = require('@playwright/test');
const proxyUrl = process.env.UI_PROXY_SERVER ? new URL(process.env.UI_PROXY_SERVER) : null;
const proxy = proxyUrl ? { server: proxyUrl.origin, ...(proxyUrl.username ? { username: decodeURIComponent(proxyUrl.username) } : {}), ...(proxyUrl.password ? { password: decodeURIComponent(proxyUrl.password) } : {}) } : undefined;
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'reports/ui.json' }]],
  use: {
    baseURL: process.env.UI_BASE_URL || 'https://www.saucedemo.com',
    browserName: 'chromium',
    channel: process.env.UI_BROWSER_CHANNEL || undefined,
    headless: true,
    ...(proxy ? { proxy } : {}),
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  }
});
