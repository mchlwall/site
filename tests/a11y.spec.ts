import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('has no automatically detectable WCAG AA accessibility violations', async ({ page }, testInfo) => {
  await page.goto('./');

  const results = await new AxeBuilder({ page })
    .include(['.big-mail', '.button'])
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  // Keep full raw output in the HTML report attachment
  await testInfo.attach('accessibility-scan-results', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  // Assert against a compact summary so terminal/CI diff stays readable
  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    targets: v.nodes.map((n) => n.target.join(' ')),
  }));

  expect(violations).toEqual([]);
});
