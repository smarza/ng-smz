import { expect, test } from '@playwright/test';

test.describe('ui-panel toggler', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await expect(page.getByTestId('panel-header')).toBeVisible();
  });

  test('toggler="header": clicar no titulo alterna e dispara before/afterToggle', async ({ page }) => {
    const panel = page.getByTestId('panel-header');
    const header = panel.locator('.p-panel-header');
    await expect(panel.locator('.p-panel-content')).toHaveCount(0);
    await expect(header).toHaveAttribute('aria-expanded', 'false');

    await panel.getByText('Pedidos concluídos').click();
    await expect(panel.locator('.p-panel-content')).toBeVisible();
    await expect(header).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByTestId('panel-log')).toHaveText('ba|0');

    await panel.getByText('Pedidos concluídos').click();
    await expect(panel.locator('.p-panel-content')).toHaveCount(0);
    await expect(page.getByTestId('panel-log')).toHaveText('baba|0');
  });

  test('toggler="header": botao do template icons nao alterna; seta alterna uma vez; teclado Enter/Espaco', async ({ page }) => {
    const panel = page.getByTestId('panel-header');

    await page.getByTestId('panel-extra').click();
    await expect(panel.locator('.p-panel-content')).toHaveCount(0);
    await expect(page.getByTestId('panel-log')).toHaveText('|1');

    await panel.locator('[data-panel-toggle]').click();
    await expect(panel.locator('.p-panel-content')).toBeVisible();
    await expect(page.getByTestId('panel-log')).toHaveText('ba|1');

    await panel.locator('.p-panel-header').focus();
    await page.keyboard.press('Enter');
    await expect(panel.locator('.p-panel-content')).toHaveCount(0);
    await page.keyboard.press('Space');
    await expect(panel.locator('.p-panel-content')).toBeVisible();
    await expect(page.getByTestId('panel-log')).toHaveText('bababa|1');
  });

  test('toggler="icon" (padrao): clicar no titulo nao alterna, so o botao', async ({ page }) => {
    const panel = page.getByTestId('panel-icon');

    await panel.getByText('Só pelo ícone').click();
    await expect(panel.locator('.p-panel-content')).toHaveCount(0);

    await panel.locator('[data-panel-toggle]').click();
    await expect(panel.locator('.p-panel-content')).toBeVisible();
  });
});

test('ui-tree-table: template colgroup aplica larguras e usa table-layout fixed', async ({ page }) => {
  await page.goto('/ui-kit-extras');
  const table = page.locator('#tree-table ui-tree-table table');
  await expect(table).toBeVisible();

  await expect(table.locator('> colgroup > col')).toHaveCount(4);
  await expect(table).toHaveCSS('table-layout', 'fixed');

  const widths = await table.locator('thead th').evaluateAll((cells) => cells.map((cell) => Math.round(cell.getBoundingClientRect().width)));
  const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  expect(widths[0]).toBe(Math.round(3 * rem));
  expect(widths[1]).toBe(Math.round(20 * rem));
  expect(widths[2]).toBe(Math.round(8 * rem));
});
