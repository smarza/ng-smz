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

  test('restaurar depois de maximizar volta a mesma caixa (x, y, largura e altura)', async ({ page }) => {
    await page.getByTestId('dlg-pct-60').click();
    const dialog = page.locator('.cdk-overlay-container [role="dialog"]');
    await expect(dialog).toBeVisible();
    const box = async (): Promise<{ x: number; y: number; width: number; height: number }> => {
      let previous = await dialog.boundingBox();
      for (let attempt = 0; attempt < 20; attempt += 1) {
        await page.waitForTimeout(100);
        const current = await dialog.boundingBox();
        if (previous && current && (['x', 'y', 'width', 'height'] as const).every((key) => Math.abs(current[key] - previous![key]) < 0.5)) return current;
        previous = current;
      }
      throw new Error('dialog box did not stabilize');
    };
    const before = await box();

    await dialog.getByRole('button', { name: 'Maximizar' }).click();
    await expect.poll(async () => Math.round((await dialog.boundingBox())!.height)).toBeGreaterThanOrEqual(890);

    await dialog.getByRole('button', { name: 'Restaurar' }).click();
    await expect.poll(async () => Math.round((await dialog.boundingBox())!.height)).toBeLessThan(890);
    const after = await box();

    expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
    expect(Math.abs(after.width - before.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(after.height - before.height)).toBeLessThanOrEqual(1);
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
