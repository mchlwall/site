import { test, expect } from '@playwright/test';

test('has page elements', async ({ page }) => {
  await page.goto('/site');

  // Main elements
  await expect(page).toHaveTitle(/Michael Wall/);
  await expect(page.getByRole('img', { name: 'Test and Deploy' })).toBeVisible();
  
  // projects
  await page.getByRole('link', { name: /Full Test Flow/i }).click({ trial: true });
  await page.getByRole('link', { name: /Post Evals/i }).click({ trial: true });
  await page.getByRole('link', { name: /Project Manager/i }).click({ trial: true });
  
  // email link
  await page.getByTestId('email-link').scrollIntoViewIfNeeded();
  await page.getByTestId('email-link').click({ trial: true });

  // Social links
  await page.getByRole('link', { name: 'GitHub' }).click({ trial: true });
  await page.getByRole('link', { name: 'LinkedIn' }).click({ trial: true });
  await page.getByRole('link', { name: 'Email' }).click({ trial: true });

  // CV link
  await page.getByRole('link', { name: 'Download CV' }).click({ trial: true });
});