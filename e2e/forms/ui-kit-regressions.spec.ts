import { expect, test } from '@playwright/test';

test.describe('ui-kit regressions', () => {
  test('date-picker accepts ISO string, timestamp and ignores invalid values without throwing', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/ui-kit-extras');

    await expect(page.getByTestId('dp-iso').locator('input')).toHaveValue(/1990/);
    await expect(page.getByTestId('dp-timestamp').locator('input')).toHaveValue(/2001/);
    await expect(page.getByTestId('dp-invalid').locator('input')).toHaveValue('');
    expect(errors.filter((message) => message.includes('getFullYear'))).toEqual([]);
  });

  test('paginator hides page links when there are no records', async ({ page }) => {
    await page.goto('/table#menu-actions');

    const search = page.getByTestId('menu-actions-search');
    await search.fill('zzzzzz-sem-resultado');

    const table = page.locator('smz-ui-table', { has: search });
    await expect(table.locator('.smz-paginator-page-selected')).toHaveCount(0);
  });
});
