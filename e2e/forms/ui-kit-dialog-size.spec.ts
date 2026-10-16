import { expect, test } from '@playwright/test';

test.describe('dialog: largura em % e relativa a viewport', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/ui-kit-extras');
    await expect(page.getByTestId('dlg-pct-40')).toBeVisible();
  });

  for (const pct of [40, 60, 80]) {
    test(`ui-dialog com width ${pct}% ocupa ~${pct}% da viewport`, async ({ page }) => {
      await page.getByTestId(`dlg-pct-${pct}`).click();
      const dialog = page.locator('.cdk-overlay-container [role="dialog"]');
      await expect(dialog).toBeVisible();

      const width = (await dialog.boundingBox())!.width;
      expect(Math.abs(width - (1440 * pct) / 100)).toBeLessThanOrEqual(2);
    });
  }

  test('maximizado ocupa a viewport e restaurar volta ao percentual', async ({ page }) => {
    await page.getByTestId('dlg-pct-40').click();
    const dialog = page.locator('.cdk-overlay-container [role="dialog"]');
    await expect(dialog).toBeVisible();

    await dialog.getByRole('button', { name: 'Maximizar' }).click();
    await expect.poll(async () => Math.round((await dialog.boundingBox())!.width)).toBeGreaterThanOrEqual(1425);

    await dialog.getByRole('button', { name: 'Restaurar' }).click();
    await expect.poll(async () => Math.round((await dialog.boundingBox())!.width)).toBe(Math.round(1440 * 0.4));
  });

  test('viewport estreita: nunca passa de 95vw', async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 800 });
    await page.getByTestId('dlg-pct-80').click();
    const dialog = page.locator('.cdk-overlay-container [role="dialog"]');
    await expect(dialog).toBeVisible();

    const width = (await dialog.boundingBox())!.width;
    expect(width).toBeLessThanOrEqual(600 * 0.95 + 1);
  });

  test('SmzDialogService (frame) com width 50% tambem e relativo a viewport', async ({ page }) => {
    await page.getByTestId('dlg-service-50').click();
    const dialog = page.locator('.cdk-overlay-container [role="dialog"]');
    await expect(dialog).toBeVisible();

    const width = (await dialog.boundingBox())!.width;
    expect(Math.abs(width - 720)).toBeLessThanOrEqual(2);
  });
});
