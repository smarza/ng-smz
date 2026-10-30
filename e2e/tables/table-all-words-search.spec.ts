import { expect, test, type Locator, type Page } from '@playwright/test';
import { navigateToTableUseCase } from '../helpers/demos-table-navigation';

const ROOT = 'columns-with-filter';
const ROW_PREFIX = `${ROOT}-row-`;

function section(page: Page): Locator {
  return page.getByTestId(`demo-table-${ROOT}`);
}

async function visibleRows(page: Page): Promise<string[]> {
  const ids = await section(page)
    .locator(`[data-testid^="${ROW_PREFIX}"]`)
    .evaluateAll((rows) => rows.map((row) => row.getAttribute('data-testid') ?? ''));
  return ids.filter((id) => /^columns-with-filter-row-[a-z0-9-]+$/.test(id)).map((id) => id.replace(ROW_PREFIX, ''));
}

async function expectRows(page: Page, expected: string[]): Promise<void> {
  await expect.poll(async () => (await visibleRows(page)).sort()).toEqual([...expected].sort());
}

test.describe('Table all-words search', () => {
  test.beforeEach(async ({ page }) => {
    await navigateToTableUseCase(page, ROOT);
    await expect(section(page).locator(`[data-testid^="${ROW_PREFIX}"]`).first()).toBeVisible();
  });

  test('pesquisa global: palavras em qualquer ordem', async ({ page }) => {
    const search = section(page).getByTestId(`${ROOT}-search`);

    await search.fill('keyboard mechanical');
    await expectRows(page, ['mechanical-keyboard']);

    await search.fill('mechanical keyboard');
    await expectRows(page, ['mechanical-keyboard']);
  });

  test('pesquisa global: palavras podem estar em campos diferentes', async ({ page }) => {
    const search = section(page).getByTestId(`${ROOT}-search`);

    // "desk" esta no nome e "office" na categoria
    await search.fill('office desk');
    await expectRows(page, ['desk-lamp', 'standing-desk']);

    await search.fill('standing office');
    await expectRows(page, ['standing-desk']);
  });

  test('pesquisa global: uma palavra segue como substring, sem acento e sem caixa', async ({ page }) => {
    const search = section(page).getByTestId(`${ROOT}-search`);

    await search.fill('MOUS');
    await expectRows(page, ['wireless-mouse']);

    await search.fill('nonexistent word');
    await expectRows(page, []);
  });

  test('filtro de coluna de texto: palavras soltas em qualquer ordem', async ({ page }) => {
    await navigateToTableUseCase(page, 'data-transform');
    const table = page.getByTestId('demo-table-data-transform');
    const rows = table.locator('tbody tr');
    await expect(rows.first()).toBeVisible();

    await table.locator('th', { hasText: 'Product' }).first().locator('.p-column-filter-menu-button').click();
    const overlay = page.locator('.p-column-filter-overlay');
    await expect(overlay).toBeVisible();
    await expect(overlay).toHaveCSS('opacity', '1');

    await overlay.locator('input').first().fill('gamer headset');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('Headset Gamer');
  });
});
