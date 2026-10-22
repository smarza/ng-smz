import { expect, test, type Locator } from '@playwright/test';
import {
  getDialogCustomButtonTestId,
  getDialogTestId,
  openDialogUseCase,
} from '../helpers/demos-dialog-navigation';

/** Caixa do elemento depois que animacoes/transicoes terminam (duas leituras seguidas iguais). */
async function stableBox(locator: Locator): Promise<{ x: number; y: number; width: number; height: number }> {
  let previous = await locator.boundingBox();
  for (let attempt = 0; attempt < 20; attempt += 1) {
    await locator.page().waitForTimeout(100);
    const current = await locator.boundingBox();
    if (previous && current && ['x', 'y', 'width', 'height'].every((key) => Math.abs(current[key as 'x'] - previous![key as 'x']) < 0.5)) return current;
    previous = current;
  }
  throw new Error('dialog box did not stabilize');
}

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

  for (const root of ['header-maximize', 'maximize-table']) {
    test(`${root} restore returns to the original size and position`, async ({ page }) => {

      await openDialogUseCase(page, root);

      const dialog = page.getByTestId(getDialogTestId(root));
      const before = await stableBox(dialog);

      await page.getByTestId(getDialogTestId(root, 'maximize')).click();
      await expect(page.getByTestId(getDialogTestId(root, 'restore'))).toBeVisible();
      const maximized = await stableBox(dialog);
      expect(maximized.width).toBeGreaterThan(before.width);

      // Conteudo que mede o dialog maximizado e fixa tamanho em px (tabelas, graficos...) nao pode inflar o dialog restaurado.
      await dialog.locator('.p-dialog-content').evaluate((content) => {
        const filler = document.createElement('div');
        filler.style.cssText = 'width: 1150px; height: 900px; flex: none;';
        content.appendChild(filler);
      });

      await page.getByTestId(getDialogTestId(root, 'restore')).click();
      await expect(page.getByTestId(getDialogTestId(root, 'maximize'))).toBeVisible();

      const after = await stableBox(dialog);
      expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.width - before.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.height - before.height)).toBeLessThanOrEqual(1);
    });
  }

  test('close-dialog custom button test id closes the dialog', async ({ page }) => {
    const root = 'close-dialog';

    await openDialogUseCase(page, root);

    await page.getByTestId(getDialogCustomButtonTestId(root, 'close')).click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });
});
