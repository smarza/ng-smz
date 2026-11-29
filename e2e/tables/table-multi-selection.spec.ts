import { expect, test, type Locator, type Page } from '@playwright/test';
import { navigateToTableUseCase } from '../helpers/demos-table-navigation';

const ROOT = 'multi-selection';

const section = (page: Page): Locator => page.getByTestId(`demo-table-${ROOT}`);
const rowCheckbox = (page: Page, id: string): Locator => page.getByTestId(`${ROOT}-row-${id}`).locator('p-tableCheckbox .p-checkbox-box');
const headerCheckbox = (page: Page): Locator => section(page).locator('p-tableHeaderCheckbox .p-checkbox-box');

/** Itens que o consumidor recebeu no ultimo callback de selecao. */
async function consumerSelection(page: Page): Promise<string[]> {
  const raw = (await page.locator('body').getAttribute('data-last-selection')) ?? '';
  return raw === '' ? [] : raw.split(',').sort();
}

test.describe('Table multi selection', () => {
  test.beforeEach(async ({ page }) => {
    await navigateToTableUseCase(page, ROOT);
    await expect(page.getByTestId(`${ROOT}-row-notebook-pro`)).toBeVisible();
  });

  test('selecionar e desselecionar linhas propaga os itens ao consumidor', async ({ page }) => {
    await rowCheckbox(page, 'notebook-pro').click();
    await expect.poll(() => consumerSelection(page)).toEqual(['notebook-pro']);

    await rowCheckbox(page, 'wireless-mouse').click();
    await expect.poll(() => consumerSelection(page)).toEqual(['notebook-pro', 'wireless-mouse']);

    await rowCheckbox(page, 'notebook-pro').click();
    await expect.poll(() => consumerSelection(page)).toEqual(['wireless-mouse']);
  });

  test('checkbox do cabecalho seleciona e limpa a pagina inteira', async ({ page }) => {
    await headerCheckbox(page).click();
    await expect.poll(async () => (await consumerSelection(page)).length).toBeGreaterThanOrEqual(10);
    await expect(rowCheckbox(page, 'notebook-pro')).toHaveClass(/p-highlight/);

    await headerCheckbox(page).click();
    await expect.poll(() => consumerSelection(page)).toEqual([]);
  });

  test('selecao respeita o filtro ativo (so os itens filtrados)', async ({ page }) => {
    await section(page).getByTestId(`${ROOT}-search`).fill('mouse');
    await expect(page.getByTestId(`${ROOT}-row-wireless-mouse`)).toBeVisible();
    await expect(page.getByTestId(`${ROOT}-row-notebook-pro`)).toHaveCount(0);

    await headerCheckbox(page).click();
    await expect.poll(() => consumerSelection(page)).toEqual(['wireless-mouse']);
  });
});
