import { test, expect, devices } from '@playwright/test';

const { defaultBrowserType: _, ...iphone15Context } = devices['iPhone 15'];

test.describe('Mobile rendering & centering', () => {
  test.use({ ...iphone15Context });

  test('renders without horizontal overflow and centers mobile CTAs', async ({ page }) => {
    await page.goto('https://mchlwall.github.io/site/');

    const viewportWidth = page.viewportSize()!.width;

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow, 'Page has horizontal scroll on mobile').toBe(false);

    const emailLink = page.getByTestId('email-link');
    const cvButton = page.getByRole('link', { name: 'Download CV' });

    for (const locator of [emailLink, cvButton]) {
      await expect(locator).toBeVisible();
      await locator.click({ trial: true });

      const box = await locator.boundingBox();
      expect(box).not.toBeNull();

      const elementCenterX = box!.x + box!.width / 2;
      const viewportCenterX = viewportWidth / 2;
      expect(Math.abs(elementCenterX - viewportCenterX)).toBeLessThanOrEqual(16);
    }
  });
});
