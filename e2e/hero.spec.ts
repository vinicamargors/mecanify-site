import { expect, test } from '@playwright/test';

test('a abertura mostra o Radar adequado à tela e leva aos recursos', async ({ page, isMobile, viewport }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Você sabe em que etapa está cada carro?');
  const print = page.getByRole('img', { name: /Tela do Radar do Pátio/ });
  await expect(print).toBeVisible();
  await expect.poll(() => print.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0 ? img.currentSrc : '')).toContain(isMobile || (viewport?.width ?? 1440) < 768 ? 'radar-390' : 'radar-1440');
  await page.getByRole('link', { name: 'Conhecer os recursos' }).click();
  await expect(page).toHaveURL(/#recursos$/);
  await expect(page.getByRole('heading', { name: 'Veja o que está parado no pátio.' })).toBeVisible();
});