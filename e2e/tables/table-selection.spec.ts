import { expect, test, type Locator, type Page } from '@playwright/test';
import { navigateToTableUseCase } from '../helpers/demos-table-navigation';

async function bodyData(page: Page, key: string): Promise<string[]> {
  const raw = (await page.locator('body').getAttribute(`data-${key}`)) ?? '';
  return raw === '' ? [] : raw.split(',').sort();
}

const row = (page: Page, root: string, id: string): Locator => page.getByTestId(`${root}-row-${id}`);

test.describe('Table row selection', () => {
  test('setRowSelectable disables rows and the header checkbox skips them', async ({ page }) => {
    const root = 'row-selectable';
    await navigateToTableUseCase(page, root);

    // 'monitor-27' is inactive.
    await expect(row(page, root, 'monitor-27').locator('p-tableCheckbox .p-checkbox-box')).toHaveClass(/p-disabled/);
    await expect(row(page, root, 'notebook-pro').locator('p-tableCheckbox .p-checkbox-box')).not.toHaveClass(/p-disabled/);

    // Clicking a disabled row does nothing.
    await row(page, root, 'monitor-27').locator('p-tableCheckbox .p-checkbox-box').click({ force: true });
    await expect.poll(() => bodyData(page, 'last-row-selectable')).toEqual([]);

    await page.getByTestId(`demo-table-${root}`).locator('p-tableHeaderCheckbox .p-checkbox-box').click();
    await expect.poll(async () => (await bodyData(page, 'last-row-selectable')).length).toBeGreaterThan(0);
    const selected = await bodyData(page, 'last-row-selectable');
    expect(selected).toContain('notebook-pro');
    expect(selected).not.toContain('monitor-27');
    expect(selected).not.toContain('headset-gamer');
  });

  test('single selection uses radio buttons and notifies the item', async ({ page }) => {
    const root = 'single-selection';
    await navigateToTableUseCase(page, root);

    await expect(page.getByTestId(`demo-table-${root}`).locator('p-tableHeaderCheckbox')).toHaveCount(0);
    await row(page, root, 'notebook-pro').locator('p-tableRadioButton .p-radiobutton-box').click();
    await expect.poll(() => bodyData(page, 'last-single-selection')).toEqual(['notebook-pro']);

    await row(page, root, 'wireless-mouse').locator('p-tableRadioButton .p-radiobutton-box').click();
    await expect.poll(() => bodyData(page, 'last-single-selection')).toEqual(['wireless-mouse']);
    await expect(row(page, root, 'notebook-pro').locator('p-tableRadioButton .p-radiobutton-box')).not.toHaveClass(/p-highlight/);

    // 'monitor-27' has stock 8 (<= 10): disabled.
    await expect(row(page, root, 'monitor-27').locator('p-tableRadioButton .p-radiobutton-box')).toHaveClass(/p-disabled/);
  });

  test('handle.clear() clears the selection programmatically', async ({ page }) => {
    const root = 'selection-clear';
    await navigateToTableUseCase(page, root);

    await row(page, root, 'notebook-pro').locator('p-tableCheckbox .p-checkbox-box').click();
    await expect.poll(() => bodyData(page, 'last-clear-selection')).toEqual(['notebook-pro']);

    await page.getByTestId('demo-table-clear-selection').click();

    await expect.poll(() => bodyData(page, 'last-clear-selection')).toEqual([]);
    await expect(row(page, root, 'notebook-pro').locator('p-tableCheckbox .p-checkbox-box')).not.toHaveClass(/p-highlight/);
  });
});
