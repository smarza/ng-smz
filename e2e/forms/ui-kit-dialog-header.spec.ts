import { expect, test, type Locator, type Page } from '@playwright/test';

const dialog = (page: Page): Locator => page.locator('.cdk-overlay-container [role="dialog"]');

test.describe('ui-dialog: smzTemplate="header" acrescenta acoes', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/ui-kit-extras');
    await page.getByTestId('dlg-hdr-open').click();
    await expect(dialog(page)).toBeVisible();
  });

  test('titulo, acao do template, maximizar e fechar coexistem na barra', async ({ page }) => {
    const d = dialog(page);
    await expect(d.getByText('Anexos')).toBeVisible();
    await expect(d.getByTestId('dlg-hdr-dock')).toBeVisible();
    await expect(d.getByRole('button', { name: 'Maximizar' })).toBeVisible();
    await expect(d.getByRole('button', { name: 'Fechar' })).toBeVisible();

    await d.getByTestId('dlg-hdr-dock').click();
    await expect(page.getByTestId('dlg-hdr-dock-count')).toHaveText('1');
    await expect(d).toBeVisible(); // clicar na acao nao fecha nem maximiza
  });

  test('maximizar e restaurar funcionam com o template de header', async ({ page }) => {
    const d = dialog(page);
    const before = Math.round((await d.boundingBox())!.width);

    await d.getByRole('button', { name: 'Maximizar' }).click();
    await expect.poll(async () => Math.round((await d.boundingBox())!.width)).toBeGreaterThanOrEqual(1425);

    await d.getByRole('button', { name: 'Restaurar' }).click();
    await expect.poll(async () => Math.round((await d.boundingBox())!.width)).toBe(before);
  });

  test('arraste pelo cabecalho continua funcionando e fechar remove o dialog', async ({ page }) => {
    const d = dialog(page);
    const box = (await d.boundingBox())!;
    await page.mouse.move(box.x + 60, box.y + 20);
    await page.mouse.down();
    await page.mouse.move(box.x + 160, box.y + 90, { steps: 5 });
    await page.mouse.up();
    const moved = (await d.boundingBox())!;
    expect(Math.round(moved.x - box.x)).toBeGreaterThanOrEqual(90);

    await d.getByRole('button', { name: 'Fechar' }).click();
    await expect(d).toHaveCount(0);
  });
});

test('headerFull substitui a barra inteira (sem titulo/controles padrao)', async ({ page }) => {
  await page.goto('/ui-kit-extras');
  await page.getByTestId('dlg-hdr-full-open').click();
  const d = dialog(page);
  await expect(d.getByTestId('dlg-hdr-full-content')).toBeVisible();
  await expect(d.getByRole('button', { name: 'Maximizar' })).toHaveCount(0);
  await expect(d.getByRole('button', { name: 'Fechar' })).toHaveCount(0);
});

test.describe('barra do ui-dialog em viewport estreito (375px)', () => {
  // Regressao da 21.10.0-next.9: o titulo com shrink-0 empurrava maximizar/fechar para fora do dialog estreito.
  for (const [open, name] of [['dlg-hdr-open', 'com template de header'], ['dlg-pct-40', 'largura 40% sem template']] as const) {
    test(`controles ficam dentro do dialog (${name})`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.goto('/ui-kit-extras');
      await page.getByTestId(open).click();
      const d = page.locator('.cdk-overlay-container [role="dialog"]');
      await expect(d).toBeVisible();
      const box = (await d.boundingBox())!;
      for (const label of ['Maximizar', 'Fechar']) {
        const b = d.getByRole('button', { name: label });
        if (await b.count() === 0) continue;
        const r = (await b.boundingBox())!;
        expect(r.x + r.width, `${label} dentro do dialog`).toBeLessThanOrEqual(box.x + box.width + 0.5);
        expect(r.x, `${label} dentro do dialog`).toBeGreaterThanOrEqual(box.x - 0.5);
      }
    });
  }
});
