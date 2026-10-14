import { expect, test } from '@playwright/test';
import {
  getDialogCustomButtonTestId,
  getDialogTestId,
  openDialogUseCase,
} from '../helpers/demos-dialog-navigation';

test.describe('SmzDialogBuilder', () => {
  test('header-title exposes root, title, close, confirm and cancel test ids', async ({ page }) => {
    const root = 'header-title';

    await openDialogUseCase(page, root);

    await expect(page.getByTestId(getDialogTestId(root))).toBeVisible();
    await expect(page.getByTestId(getDialogTestId(root, 'title'))).toBeVisible();
    await expect(page.getByTestId(getDialogTestId(root, 'close'))).toBeVisible();
    await expect(page.getByTestId(getDialogTestId(root, 'confirm'))).toBeVisible();
    await expect(page.getByTestId(getDialogTestId(root, 'cancel'))).toBeVisible();
  });

  test('header-title close button dismisses the dialog', async ({ page }) => {
    const root = 'header-title';

    await openDialogUseCase(page, root);

    await page.getByTestId(getDialogTestId(root, 'close')).click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });

  test('header-title cancel button dismisses the dialog', async ({ page }) => {
    const root = 'header-title';

    await openDialogUseCase(page, root);

    await page.getByTestId(getDialogTestId(root, 'cancel')).click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });

  test('builtin-buttons exposes ok, confirm and cancel test ids', async ({ page }) => {
    const root = 'builtin-buttons';

    await openDialogUseCase(page, root);

    await expect(page.getByTestId(getDialogTestId(root, 'ok'))).toBeVisible();
    await expect(page.getByTestId(getDialogTestId(root, 'confirm'))).toBeVisible();
    await expect(page.getByTestId(getDialogTestId(root, 'cancel'))).toBeVisible();

    await page.getByTestId(getDialogTestId(root, 'ok')).click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });

  test('with-form confirm closes the dialog after filling required fields', async ({ page }) => {
    const root = 'with-form';

    await openDialogUseCase(page, root);

    const dialog = page.getByTestId(getDialogTestId(root));

    await expect(page.getByTestId('with-form-form')).toBeVisible();
    await dialog.locator('#name').fill('Ada Lovelace');
    await dialog.locator('#email').fill('ada@example.com');

    await dialog.locator('#country').click();
    await page.getByRole('option', { name: 'Brazil' }).click();
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await expect(dialog.locator('#country')).toContainText('Brazil');

    // A validade do form e atualizada com debounce (behaviors.debounceTime, padrao 400ms): confirmar antes disso e ignorado.
    await page.waitForTimeout(600);
    await page.getByTestId(getDialogTestId(root, 'confirm')).click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });

  test('header-maximize maximize and restore use derived test ids', async ({ page }) => {
    const root = 'header-maximize';

    await openDialogUseCase(page, root);

    await expect(page.getByTestId(getDialogTestId(root, 'maximize'))).toBeVisible();
    await page.getByTestId(getDialogTestId(root, 'maximize')).click();

    await expect(page.getByTestId(getDialogTestId(root, 'restore'))).toBeVisible();
    await page.getByTestId(getDialogTestId(root, 'restore')).click();

    await expect(page.getByTestId(getDialogTestId(root, 'maximize'))).toBeVisible();
  });

  test('close-dialog custom button test id closes the dialog', async ({ page }) => {
    const root = 'close-dialog';

    await openDialogUseCase(page, root);

    await page.getByTestId(getDialogCustomButtonTestId(root, 'close')).click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });
});
