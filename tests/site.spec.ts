import { test, expect } from '@playwright/test';

// to do - add selectors file

test('has page elements', async ({ page }) => {
  await page.goto('/site');

  // Main elements
  await expect(page).toHaveTitle(/Michael Wall/);
  const badge = page.getByRole('img', { name: 'Test and Deploy' });
  await expect(badge).toBeVisible();
  expect(await badge.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  
  // projects
  await page.getByRole('link', { name: /Full Test Flow/i }).click({ trial: true });
  expect(page.getByRole('link', { name: /Full Test Flow/i })).toHaveAttribute('href', 'https://github.com/mchlwall/full-test-flow'); // dupe selector here
  await page.getByRole('link', { name: /Post Evals/i }).click({ trial: true });
  expect(page.getByRole('link', { name: /Post Evals/i })).toHaveAttribute('href', 'https://github.com/mchlwall/post-evals');
  await page.getByRole('link', { name: /Project Manager/i }).click({ trial: true });
  expect(page.getByRole('link', { name: /Project Manager/i })).toHaveAttribute('href', 'https://github.com/mchlwall/project-manager');

  
  // email link
  // await page.getByTestId('email-link').scrollIntoViewIfNeeded();
  // await page.getByTestId('email-link').click({ trial: true });
  
  const emailLink = page.getByTestId('email-link');
  await emailLink.scrollIntoViewIfNeeded();
  await expect(emailLink).toBeVisible();
  await emailLink.click({ trial: true });
  await expect(emailLink).toHaveAttribute('href', 'mailto:mchlwall@gmail.com');
  

  // Social links
  await page.getByRole('link', { name: 'GitHub' }).click({ trial: true });
  expect(page.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/mchlwall');
  await page.getByRole('link', { name: 'LinkedIn' }).click({ trial: true });
  expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/mchlwall');
  await page.getByRole('link', { name: 'Email' }).click({ trial: true });
  expect(page.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:mchlwall@gmail.com');

  // CV link
  await page.getByRole('link', { name: 'Download CV' }).click({ trial: true });
  // intercept the download event here and verify it
  /*
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download CV' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('michael-wall-cv.pdf');
  */

  // other
  /* 
  - add a mobile browser seperate test - check centering and rendering
  - add a beforeEach js listener check
  - try add a a11y test using axe-core/playwright
  */
});