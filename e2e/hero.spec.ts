import { expect, test } from '@playwright/test';

test('a abertura mostra o pátio e leva aos recursos', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Você sabe em que etapa está cada carro?');
  await expect(page.locator('[data-patio] .carro')).toHaveCount(6);
  await page.getByRole('link', { name: 'Conhecer os recursos' }).click();
  await expect(page).toHaveURL(/#recursos$/);
  await expect(page.getByRole('heading', { name: 'Veja o que está parado no pátio.' })).toBeVisible();
});

test('os carros mudam de etapa sozinhos e a pausa segura o pátio', async ({ page }) => {
  await page.goto('/');
  const kwid = page.locator('[data-placa=XYZ1A23]');
  await expect(kwid).toHaveAttribute('data-etapa', '3');
  await expect(kwid).toHaveAttribute('data-etapa', 'entregue');
  await page.getByRole('button', { name: 'Pausar animação do pátio' }).click();
  const parado = await kwid.getAttribute('transform');
  await page.waitForTimeout(500);
  expect(await kwid.getAttribute('transform')).toBe(parado);
  await page.getByRole('button', { name: 'Continuar animação do pátio' }).click();
  await expect.poll(() => kwid.getAttribute('transform')).not.toBe(parado);
});

test('o carro entregue some do pátio', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-placa=XYZ1A23]')).toBeHidden({ timeout: 10_000 });
});

test('escolher um carro pelo teclado mostra a etapa e o serviço', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Ranger XLS/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-ficha]')).toContainText('Ranger XLS está esperando peça');
  await expect(page.locator('[data-ficha]')).toContainText('Embreagem, R$ 3.120,00');
});

test.describe('reduzir movimento', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('o pátio fica parado, mas os carros respondem ao clique', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2500);
    await expect(page.locator('[data-placa=XYZ1A23]')).toHaveAttribute('data-etapa', '3');
    await expect(page.locator('[data-pausa]')).toBeHidden();
    await page.locator('[data-placa=XYZ1A23]').click();
    await expect(page.locator('[data-ficha]')).toContainText('Kwid Zen já pode ser entregue');
  });
});
