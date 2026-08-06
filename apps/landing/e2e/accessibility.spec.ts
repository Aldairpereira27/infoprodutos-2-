import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('acessibilidade - landing page (WCAG 2.1 A/AA)', () => {
  test('nao possui violacoes automaticamente detectaveis', async ({ page }) => {
    await page.goto('/');

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations).toEqual([]);
  });
});
