import { expect, test, type Locator, type Page } from '@playwright/test';
import { navigateToTableUseCase } from '../helpers/demos-table-navigation';

const footerCell = (page: Page, root: string, field: string): Locator => page.getByTestId(`${root}-footer-${field}`);

/** Normalizes NBSP so assertions do not depend on the ICU build. */
const text = async (locator: Locator): Promise<string> => (await locator.innerText()).replace(new RegExp(String.fromCharCode(160), 'g'), ' ').trim();

test.describe('Table footer totals', () => {
  test('renders the sum, the average and the label of the columns', async ({ page }) => {
    const root = 'footer-totals';
    await navigateToTableUseCase(page, root);

    await expect(footerCell(page, root, 'name')).toHaveText('Total');
    // Sum of the 12 sample products (all items, not only the first page of 5).
    expect(await text(footerCell(page, root, 'price'))).toBe('R$ 11.357,00');
    expect(await text(footerCell(page, root, 'stock'))).toBe('489,00');
    expect(await text(footerCell(page, root, 'rating'))).toBe('4.3');
  });

  test('totals follow the active filter', async ({ page }) => {
    const root = 'footer-totals';
    await navigateToTableUseCase(page, root);

    await page.getByTestId(`${root}-search`).fill('mouse');
    await expect(page.getByTestId(`${root}-row-wireless-mouse`)).toBeVisible();
    expect(await text(footerCell(page, root, 'price'))).toBe('R$ 129,90');
    expect(await text(footerCell(page, root, 'stock'))).toBe('85,00');
  });

  test('footer-only table hides the body rows and keeps the totals', async ({ page }) => {
    const root = 'footer-only';
    await navigateToTableUseCase(page, root);

    await expect(footerCell(page, root, 'name')).toHaveText('Total of the order');
    expect(await text(footerCell(page, root, 'price'))).toBe('R$ 11.357,00');
    await expect(page.getByTestId(`${root}-row-notebook-pro`)).toHaveCount(0);
  });
});
