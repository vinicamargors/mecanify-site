import { expect, test } from '@playwright/test';

test('demonstração avança automaticamente e aceita toque no celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const demonstracao = page.locator('#demonstracao');
  await demonstracao.scrollIntoViewIfNeeded();
  await expect(demonstracao.getByRole('heading', { name: 'Nova ordem de serviço' })).toBeVisible();
  await expect(demonstracao.getByRole('heading', { name: 'Orçamento enviado' })).toBeVisible({ timeout: 9000 });
  await demonstracao.getByRole('button', { name: '03 Pátio' }).click();
  await expect(demonstracao.getByRole('heading', { name: 'Serviço em andamento' })).toBeVisible();
});

test('movimento reduzido mantém o controle manual', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const demonstracao = page.locator('#demonstracao');
  await demonstracao.scrollIntoViewIfNeeded();
  await demonstracao.getByRole('button', { name: '02 Orçamento' }).click();
  await expect(demonstracao.getByRole('heading', { name: 'Orçamento enviado' })).toBeVisible();
  await expect(demonstracao.locator('.product')).not.toHaveClass(/is-playing/);
});
