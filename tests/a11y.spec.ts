import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('has no automatically detectable WCAG AA accessibility violations', async ({ page }, testInfo) => {
  await page.goto('https://mchlwall.github.io/site/');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  await testInfo.attach('accessibility-scan-results', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  const summary = results.violations.map(
    (v) => `${v.id} (${v.nodes.length} nodes): ${v.help}`
  );

  expect(results.violations, summary.join('\n')).toEqual([]);
});
