import { expect, test } from '@playwright/test';
import { getDialogCustomButtonTestId, getDialogTestId, openDialogUseCase } from '../helpers/demos-dialog-navigation';

test.describe('Dialog footer custom button icon and gap', () => {
  test('icon-buttons renders the icon on custom buttons and keeps the default 0.5rem gap', async ({ page }) => {
    const root = 'icon-buttons';
    await openDialogUseCase(page, root);

    const exportButton = page.getByTestId(getDialogCustomButtonTestId(root, 'export'));
    await expect(exportButton).toBeVisible();
    await expect(exportButton.locator('.fa-file-export')).toHaveCount(1);
    await expect(page.getByTestId(getDialogCustomButtonTestId(root, 'duplicate')).locator('.fa-copy')).toHaveCount(1);

    const gap = await page.getByTestId(getDialogTestId(root)).locator('.smz-dialog-footer-actions').evaluate((el) => getComputedStyle(el).columnGap);
    expect(gap).toBe('8px');
  });

  test('footer-gap applies --smz-dialog-footer-gap', async ({ page }) => {
    const root = 'footer-gap';
    await openDialogUseCase(page, root);

    await expect(page.getByTestId(getDialogCustomButtonTestId(root, 'export'))).toBeVisible();
    const gap = await page.getByTestId(getDialogTestId(root)).locator('.smz-dialog-footer-actions').evaluate((el) => getComputedStyle(el).columnGap);
    expect(gap).toBe('24px');
  });
});
