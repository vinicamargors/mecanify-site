import { expect, test } from '@playwright/test';

test('plano Básico lista o que inclui e usa singular para 1 funcionário', async ({ page }) => {
  await page.route('**/api/planos', (r) =>
    r.fulfill({ json: [{ slug: 'basico', nome: 'BÁSICO', valor_mensal: 49.99, max_funcionarios: 1, recursos: {} }] }),
  );
  await page.goto('/');
  await expect(page.locator('#planos [data-recursos] li')).toHaveText([
    'Até 1 funcionário',
    'Controle do pátio',
    'Ordens de serviço',
    'Clientes e veículos',
    'Estoque de peças',
  ]);
});
