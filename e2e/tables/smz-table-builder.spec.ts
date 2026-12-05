import { expect, test } from '@playwright/test';
import {
  getTableCellTestId,
  getTableColumnTestId,
  getTableRowMenuTestId,
  getTableRowTestId,
  getTableTestId,
  navigateToTableUseCase,
} from '../helpers/demos-table-navigation';

const sampleRowId = 'notebook-pro';

test.describe('SmzTableBuilder', () => {
  test('basic table is visible by library test id', async ({ page }) => {
    const root = 'basic';

    await navigateToTableUseCase(page, root);

    await expect(page.getByTestId(getTableTestId(root))).toBeVisible();
  });

  test('basic search filters rows using the search test id', async ({ page }) => {
    const root = 'basic';

    await navigateToTableUseCase(page, root);

    const table = page.getByTestId(getTableTestId(root));

    await table.getByTestId(getTableTestId(root, 'search')).fill('Notebook');
    await expect(table.getByTestId(getTableRowTestId(root, sampleRowId))).toBeVisible();
    await expect(table.getByTestId(getTableRowTestId(root, 'wireless-mouse'))).toHaveCount(0);
  });

  test('basic column header test id is clickable for sort', async ({ page }) => {
    const root = 'basic';

    await navigateToTableUseCase(page, root);

    const productHeader = page.getByTestId(getTableColumnTestId(root, 'name'));

    await productHeader.click();
    await expect(productHeader).toHaveAttribute('aria-sort', /ascending|descending/);
  });

  test('basic row and cell test ids expose sample product data', async ({ page }) => {
    const root = 'basic';

    await navigateToTableUseCase(page, root);

    const row = page.getByTestId(getTableRowTestId(root, sampleRowId));
    const nameCell = page.getByTestId(getTableCellTestId(root, sampleRowId, 'name'));

    await expect(row).toBeVisible();
    await expect(nameCell).toContainText('Notebook Pro');
  });

  test('menu-actions row menu opens from the derived test id', async ({ page }) => {
    const root = 'menu-actions';

    await navigateToTableUseCase(page, root);

    await page.getByTestId(getTableRowMenuTestId(root, sampleRowId)).click();
    await expect(page.getByRole('menuitem', { name: 'View Details' })).toBeVisible();

    // O callback do item recebe o dado da linha (e nao o evento do menu).
    await page.getByRole('menuitem', { name: 'View Details' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-last-menu-action', 'view:Notebook Pro');
  });

  test('row-click-callback uses the row test id', async ({ page }) => {
    const root = 'row-click-callback';

    await navigateToTableUseCase(page, root);

    await page.getByTestId(getTableRowTestId(root, sampleRowId)).click();
    await expect(page.getByTestId('demo-table-row-click-feedback')).toContainText('Notebook Pro · Electronics');
  });

  // smarza/ng-smz#153: só a linha com ação (clique, expansão ou seleção) mostra a mão.
  test('row without action keeps the default cursor', async ({ page }) => {
    const root = 'basic';

    await navigateToTableUseCase(page, root);

    const row = page.getByTestId(getTableRowTestId(root, sampleRowId));

    await expect(row).not.toHaveClass(/p-selectable-row/);
    await expect(row).not.toHaveCSS('cursor', 'pointer');
  });

  test('row with click callback shows the hand cursor', async ({ page }) => {
    const root = 'row-click-callback';

    await navigateToTableUseCase(page, root);

    const row = page.getByTestId(getTableRowTestId(root, sampleRowId));

    await expect(row).toHaveClass(/p-selectable-row/);
    await expect(row).toHaveCSS('cursor', 'pointer');
  });
});
