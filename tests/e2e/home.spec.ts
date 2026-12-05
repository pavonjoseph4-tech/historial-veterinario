import { expect, test } from '@playwright/test';

test('la pantalla principal de VetCare carga los módulos clínicos', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('VetCare');
  await expect(page.getByRole('heading', { name: 'Módulos clínicos activos' })).toBeVisible();
});