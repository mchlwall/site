import { test, expect, Page, ConsoleMessage, Response } from '@playwright/test';

test.describe('Portfolio page health', () => {
  let pageErrors: Error[] = [];
  let consoleErrors: string[] = [];
  let failedResponses: { url: string; status: number }[] = [];

  test.beforeEach(async ({ page }) => {
    pageErrors = [];
    consoleErrors = [];
    failedResponses = [];

    // 1. Uncaught exceptions in page scripts
    page.on('pageerror', (err: Error) => {
      pageErrors.push(err);
    });

    // 2. Explicit console.error calls (and browser error logs)
    page.on('console', (msg: ConsoleMessage) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    // 3. HTTP 4xx/5xx responses (e.g., missing CSS, JS, or images on your site)
    page.on('response', (res: Response) => {
      const url = res.url();
      // Scope to your own site/assets so third-party 429s or ad/analytics blocks don't flake
      if (url.startsWith('https://mchlwall.github.io/site/') && res.status() >= 400) {
        failedResponses.push({ url, status: res.status() });
      }
    });

    await page.goto('https://mchlwall.github.io/site/');
  });

  test.afterEach(async () => {
    expect(pageErrors, `Uncaught page errors: ${pageErrors.map(e => e.message).join('; ')}`).toEqual([]);
    expect(consoleErrors, `Console errors: ${consoleErrors.join('; ')}`).toEqual([]);
    expect(failedResponses, `Failed asset responses: ${JSON.stringify(failedResponses)}`).toEqual([]);
  });

  test('renders main page cleanly', async ({ page }) => {
    await expect(page).toHaveTitle(/.+/);
  });
});