import { test, expect } from '@playwright/test';

test.describe('landing page - fundacao', () => {
  test('carrega a pagina inicial e exibe a secao de oferta com preco', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/El Secreto de la Insulina/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('button', { name: /plan de 21 días/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Programa Completo/i })).toBeVisible();
  });

  test('nao renderiza nenhum marcador de placeholder na copy publicada', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('main')).not.toContainText('[PLACEHOLDER]');
    await expect(page.getByRole('main')).not.toContainText(/\{[a-zA-Z]+\}/);
  });

  test('preserva os parametros de UTM apos o carregamento da pagina', async ({ page }) => {
    await page.goto('/?utm_source=meta&utm_campaign=lancamento');

    // A captura de atribuicao roda em um useEffect do client component
    // PageViewTracker, que so executa apos a hidratacao - aguardamos a
    // chave aparecer no localStorage em vez de ler imediatamente apos o load.
    await expect
      .poll(() => page.evaluate(() => window.localStorage.getItem('el-secreto:attribution')))
      .toContain('utm_source');

    const stored = await page.evaluate(() => window.localStorage.getItem('el-secreto:attribution'));
    expect(stored).toContain('meta');
  });
});
