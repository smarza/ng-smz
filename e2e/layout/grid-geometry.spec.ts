import { expect, test } from '@playwright/test';
import { getDialogTestId, openDialogUseCase } from '../helpers/demos-dialog-navigation';
import { GRID_VIEWPORTS, expectGeometry, prepareDeterministicPage } from '../helpers/geometry';

/**
 * Geometria do grid legado em 5 viewports (ng-smz#27). Baselines em `e2e/layout/__geometry__/`.
 * Telas: paginas do demos (todos os use cases de formulario de uma vez em /forms) e dialogs em estados relevantes.
 */

const PAGES = ['forms', 'dialogs', 'table', 'multi-tables', 'cards', 'timeline', 'comments', 'tree', 'ui-kit', 'ui-kit-extras', 'notifications', 'faqs', 'document', 'chart', 'gauge'] as const;

/** Dialogs do demos que exercitam o grid: formulario, tabela, conteudo generico e maximizar/restaurar. */
const DIALOGS = ['with-form', 'form-calendar', 'conditional', 'table-selection-required', 'builtin-buttons', 'message'] as const;

for (const viewport of GRID_VIEWPORTS) {
  test.describe(`geometria @${viewport}px`, () => {
    for (const route of PAGES) {
      test(`pagina /${route}`, async ({ page }, testInfo) => {
        await page.goto(`/${route}`);
        await prepareDeterministicPage(page, viewport);
        await expectGeometry(page, testInfo, `page-${route}`, viewport);
      });
    }

    for (const dialog of DIALOGS) {
      test(`dialog ${dialog}`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width: viewport, height: 900 });
        await openDialogUseCase(page, dialog);
        await prepareDeterministicPage(page, viewport);
        await expectGeometry(page, testInfo, `dialog-${dialog}`, viewport);
      });
    }

    test('dialog maximizar e restaurar', async ({ page }, testInfo) => {
      const root = 'maximize-table';
      await page.setViewportSize({ width: viewport, height: 900 });
      await openDialogUseCase(page, root);
      await prepareDeterministicPage(page, viewport);
      await expectGeometry(page, testInfo, 'dialog-maximize-before', viewport);

      await page.getByTestId(getDialogTestId(root, 'maximize')).click();
      await expect(page.getByTestId(getDialogTestId(root, 'restore'))).toBeVisible();
      await expectGeometry(page, testInfo, 'dialog-maximize-maximized', viewport);

      await page.getByTestId(getDialogTestId(root, 'restore')).click();
      await expect(page.getByTestId(getDialogTestId(root, 'maximize'))).toBeVisible();
      await expectGeometry(page, testInfo, 'dialog-maximize-restored', viewport);
    });
  });
}
