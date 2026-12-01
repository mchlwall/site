import { test, expect } from '@playwright/test';

// to do - add selectors file

test('full page functionality', async ({ page }) => {
  await page.goto('/site');

  // Main elements
  await expect(page).toHaveTitle(/Michael Wall/);
  const badge = page.getByRole('img', { name: 'Test and Deploy' });
  await expect(badge).toBeVisible();
  expect(await badge.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  
  // projects
  const projectLinks = [
    { name: /Full Test Flow/i, href: 'https://github.com/mchlwall/full-test-flow' },
    { name: /Post Evals/i, href: 'https://github.com/mchlwall/post-evals' },
    { name: /Project Manager/i, href: 'https://github.com/mchlwall/project-manager' },
  ];
  for (const link of projectLinks) {
    await page.getByRole('link', { name: link.name }).click({ trial: true });
    expect(page.getByRole('link', { name: link.name })).toHaveAttribute('href', link.href);
  }
  
  // email link
  const emailLink = page.getByTestId('email-link');
  await emailLink.scrollIntoViewIfNeeded();
  await expect(emailLink).toBeVisible();
  await emailLink.click({ trial: true });
  await expect(emailLink).toHaveAttribute('href', 'mailto:mchlwall@gmail.com');
  

  // Social links
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/mchlwall' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/mchlwall' },
    { name: 'Email', href: 'mailto:mchlwall@gmail.com' },
  ];
  for (const link of socialLinks) {
    await page.getByRole('link', { name: link.name }).click({ trial: true });
    expect(page.getByRole('link', { name: link.name })).toHaveAttribute('href', link.href);
  }

  // CV link
  // intercept the download event here to verify it
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download CV' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('michael-wall-cv.pdf');
  

  // other
  /* 
  - add a mobile browser seperate test - check centering and rendering
  - add a beforeEach js listener check
  - try add a a11y test using axe-core/playwright
  */
});