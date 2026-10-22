import { expect, test, type Locator, type Page } from '@playwright/test';

const rows = (page: Page): Locator => page.locator('[data-testid="tt-row"] tbody tr');
const log = (page: Page): Locator => page.getByTestId('tt-row-log');

test.describe('ui-tree-table: expandOnRowClick e area da seta', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await expect(page.getByTestId('tt-row-p1')).toBeVisible();
  });

  test('clicar na linha expande e recolhe e emite nodeExpand/nodeCollapse', async ({ page }) => {
    await expect(rows(page)).toHaveCount(2);

    await page.getByTestId('tt-row-p1').locator('td').nth(1).click();
    await expect(rows(page)).toHaveCount(4);
    await expect(log(page)).toHaveText('e|0');

    await page.getByTestId('tt-row-p1').locator('td').nth(1).click();
    await expect(rows(page)).toHaveCount(2);
    await expect(log(page)).toHaveText('ec|0');
  });

  test('cliques em botao, link e checkbox dentro da linha nao alternam', async ({ page }) => {
    await page.getByTestId('tt-row-btn-p1').click();
    await page.getByTestId('tt-row-link-p1').click();
    await page.getByTestId('tt-row-p1').locator('ui-tree-table-checkbox button').click();

    await expect(rows(page)).toHaveCount(2);
    await expect(log(page)).toHaveText('|2'); // 2 acoes (botao e link); nenhum expand/collapse
  });

  test('linha sem filhos nao parece clicavel e nao alterna', async ({ page }) => {
    const leaf = page.getByTestId('tt-row-leaf');
    expect(await leaf.evaluate((el) => getComputedStyle(el).cursor)).not.toBe('pointer');
    expect(await leaf.evaluate((el) => el.getAttribute('tabindex'))).toBeNull();
    await leaf.locator('td').nth(1).click();
    await expect(log(page)).toHaveText('|0');

    const parent = page.getByTestId('tt-row-p1');
    expect(await parent.evaluate((el) => getComputedStyle(el).cursor)).toBe('pointer');
  });

  test('teclado: Enter e Espaco na linha focada alternam', async ({ page }) => {
    const parent = page.getByTestId('tt-row-p1');
    await parent.focus();
    await page.keyboard.press('Enter');
    await expect(rows(page)).toHaveCount(4);
    await page.keyboard.press('Space');
    await expect(rows(page)).toHaveCount(2);
  });

  test('alvo da seta: md >= 32px (padrao), sm 24px e lg 40px; a altura da linha nao cresce', async ({ page }) => {
    const sizes = page.getByTestId('tt-sizes');
    const buttons = sizes.locator('ui-tree-table-toggler button');
    const [sm, md, lg] = await Promise.all([0, 2, 4].map(async (i) => (await buttons.nth(i).boundingBox())!));
    expect(Math.round(sm.width)).toBe(24);
    expect(Math.round(md.width)).toBeGreaterThanOrEqual(32);
    expect(Math.round(md.height)).toBeGreaterThanOrEqual(32);
    expect(Math.round(lg.width)).toBe(40);

    const rowHeights = await sizes.locator('tbody tr').evaluateAll((trs) => trs.map((tr) => Math.round(tr.getBoundingClientRect().height)));
    expect(Math.max(...rowHeights) - Math.min(...rowHeights)).toBeLessThanOrEqual(2);
  });
});
