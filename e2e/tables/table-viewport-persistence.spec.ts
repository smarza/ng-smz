import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  clearViewportPersistenceStorage,
  getDemoTableUseCaseTestId,
  getTableColumnTestId,
  getTableTestId,
  navigateToTableUseCase,
  VIEWPORT_PERSISTENCE_STORAGE_KEY,
} from '../helpers/demos-table-navigation';

const useCaseId = 'viewport-persistence';

function getSection(page: Page): Locator {
  return page.getByTestId(getDemoTableUseCaseTestId(useCaseId));
}

function getTable(section: Locator): Locator {
  return section.getByTestId(getTableTestId(useCaseId));
}

function getGlobalFilterInput(section: Locator): Locator {
  return section.getByTestId(getTableTestId(useCaseId, 'search'));
}

function getPaginator(section: Locator): Locator {
  return getTable(section).locator('.p-paginator');
}

function getActivePageButton(section: Locator): Locator {
  return getPaginator(section).locator('.p-paginator-page-selected');
}

function getRowsPerPageDropdown(section: Locator): Locator {
  return getPaginator(section).locator('.p-paginator-rpp-dropdown');
}

async function goToPage(section: Locator, pageNumber: number): Promise<void> {
  const pageButton = getPaginator(section).getByRole('button', { name: String(pageNumber), exact: true });

  await pageButton.click();
  await expect(getActivePageButton(section)).toContainText(String(pageNumber));
}

async function setRowsPerPage(section: Locator, rows: number): Promise<void> {
  const page = section.page();

  await getRowsPerPageDropdown(section).click();
  await page.getByRole('option', { name: String(rows), exact: true }).click();
}

async function hideColumn(section: Locator, columnLabel: string): Promise<void> {
  const page = section.page();
  const multiselect = section.getByTestId(getTableTestId(useCaseId, 'column-visibility'));
  const panel = page.locator('.cdk-overlay-container [role="listbox"]');

  await multiselect.click();
  await panel.waitFor({ state: 'visible' });
  await panel.locator('li').filter({ hasText: columnLabel }).click();
  await multiselect.click();
  await panel.waitFor({ state: 'hidden' });
}

async function waitForTableReady(section: Locator): Promise<void> {
  await expect(getPaginator(section)).toBeVisible();
  await expect(getTable(section)).toBeVisible();
}

async function reloadAndWaitForDemo(page: Page): Promise<Locator> {
  await page.reload();
  await page.waitForLoadState('networkidle');

  const section = getSection(page);

  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
  await waitForTableReady(section);

  return section;
}

test.describe('Table viewport persistence (per user)', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    await navigateToTableUseCase(page, useCaseId);
    await clearViewportPersistenceStorage(page);
    await page.reload();
    await page.waitForLoadState('networkidle');

    const section = getSection(page);

    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await waitForTableReady(section);
    await expect(getTable(section).locator('tbody tr')).toHaveCount(10);
  });

  test('global filter persists after reload', async ({ page }) => {
    const section = getSection(page);
    const globalFilterInput = getGlobalFilterInput(section);

    await globalFilterInput.fill('Notebook');
    await expect(getTable(section).locator('tbody tr')).toHaveCount(1);

    const reloadedSection = await reloadAndWaitForDemo(page);

    await expect(getGlobalFilterInput(reloadedSection)).toHaveValue('Notebook');
    await expect(getTable(reloadedSection).locator('tbody tr')).toHaveCount(1);
  });

  test('pagination page and page size persist after reload', async ({ page }) => {
    const section = getSection(page);

    await goToPage(section, 2);
    await setRowsPerPage(section, 5);
    await goToPage(section, 2);

    await expect(getTable(section).locator('tbody tr')).toHaveCount(5);

    const storedState = await page.evaluate(
      (storageKey) => localStorage.getItem(storageKey),
      VIEWPORT_PERSISTENCE_STORAGE_KEY,
    );

    expect(storedState).toContain('"pagination"');

    const reloadedSection = await reloadAndWaitForDemo(page);

    await expect(getActivePageButton(reloadedSection)).toContainText('2');
    await expect(getRowsPerPageDropdown(reloadedSection)).toContainText('5');
    await expect(getTable(reloadedSection).locator('tbody tr')).toHaveCount(5);
  });

  test('sort persists after reload when save is triggered', async ({ page }) => {
    const section = getSection(page);
    const productHeader = getTable(section).getByTestId(getTableColumnTestId(useCaseId, 'name'));

    await productHeader.click();
    await expect(productHeader).toHaveAttribute('aria-sort', /ascending|descending/);

    await getGlobalFilterInput(section).fill('a');
    await getGlobalFilterInput(section).fill('');

    const reloadedSection = await reloadAndWaitForDemo(page);
    const reloadedProductHeader = getTable(reloadedSection).getByTestId(getTableColumnTestId(useCaseId, 'name'));

    await expect(reloadedProductHeader).toHaveAttribute('aria-sort', /ascending|descending/);
  });

  test('column visibility persists after reload', async ({ page }) => {
    const section = getSection(page);

    await hideColumn(section, 'Stock');

    await expect(getTable(section).getByTestId(getTableColumnTestId(useCaseId, 'stock'))).toHaveCount(0);

    const reloadedSection = await reloadAndWaitForDemo(page);

    await expect(getTable(reloadedSection).getByTestId(getTableColumnTestId(useCaseId, 'stock'))).toHaveCount(0);
    await expect(getTable(reloadedSection).getByTestId(getTableColumnTestId(useCaseId, 'name'))).toHaveCount(1);
  });

  test('combined viewport state persists after reload', async ({ page }) => {
    const section = getSection(page);

    await hideColumn(section, 'Stock');
    await expect(getTable(section).getByTestId(getTableColumnTestId(useCaseId, 'stock'))).toHaveCount(0);

    await goToPage(section, 2);
    await setRowsPerPage(section, 5);
    await goToPage(section, 2);
    await getGlobalFilterInput(section).fill('a');

    const productHeader = getTable(section).getByTestId(getTableColumnTestId(useCaseId, 'name'));

    await productHeader.click();
    await getGlobalFilterInput(section).fill('ab');
    await getGlobalFilterInput(section).fill('a');

    const reloadedSection = await reloadAndWaitForDemo(page);

    await expect(getGlobalFilterInput(reloadedSection)).toHaveValue('a');
    await expect(getActivePageButton(reloadedSection)).toContainText('2');
    await expect(getRowsPerPageDropdown(reloadedSection)).toContainText('5');
    await expect(getTable(reloadedSection).getByTestId(getTableColumnTestId(useCaseId, 'stock'))).toHaveCount(0);

    const reloadedProductHeader = getTable(reloadedSection).getByTestId(getTableColumnTestId(useCaseId, 'name'));

    await expect(reloadedProductHeader).toHaveAttribute('aria-sort', /ascending|descending/);
  });
});
