import { expect, test } from '@playwright/test';
import { openDialogUseCase } from '../helpers/demos-dialog-navigation';
import { GRID_VIEWPORTS, prepareDeterministicPage } from '../helpers/geometry';

/**
 * Baselines visuais do grid (ng-smz#27). Snapshots por plataforma em `e2e/layout/__screenshots__/`
 * (Playwright acrescenta o sufixo do SO). Apoio a revisao humana; o gate fino e a geometria (grid-geometry.spec.ts).
 * Atualizar: `npx playwright test e2e/layout/grid-visual.spec.ts --update-snapshots` (ver e2e/README.md).
 */

const SHOT = { animations: 'disabled' as const, caret: 'hide' as const, maxDiffPixels: 0 };

/**
 * O menu lateral lista todas as páginas do demos: cada página nova mudava os screenshots de todas as outras
 * (ng-smz#94). O conteúdo do menu fica invisível aqui (o espaço dele continua no layout); a navegação tem os próprios testes.
 */
const HIDE_NAV_CSS = '.demos-nav { visibility: hidden !important; }';

/** Formularios do catalogo que combinam larguras de coluna (os primeiros use cases cobrem layout/templates). */
const FORM_SECTIONS = 6;

for (const viewport of GRID_VIEWPORTS) {
  test.describe(`visual @${viewport}px`, () => {
    test('formularios do catalogo', async ({ page }) => {
      await page.goto('/forms');
      await prepareDeterministicPage(page, viewport);
      const sections = page.locator('[data-testid^="demo-forms-"]');
      const total = Math.min(await sections.count(), FORM_SECTIONS);
      for (let index = 0; index < total; index += 1) {
        const section = sections.nth(index);
        await section.scrollIntoViewIfNeeded();
        await expect(section).toHaveScreenshot(`forms-${index + 1}-${viewport}.png`, SHOT);
      }
    });

    for (const route of ['table', 'ui-kit-extras', 'cards', 'comments', 'tree', 'document'] as const) {
      test(`pagina /${route}`, async ({ page }) => {
        await page.goto(`/${route}`);
        await prepareDeterministicPage(page, viewport);
        await page.addStyleTag({ content: HIDE_NAV_CSS });
        await expect(page).toHaveScreenshot(`page-${route}-${viewport}.png`, SHOT);
      });
    }

    for (const dialog of ['with-form', 'table-selection-required'] as const) {
      test(`dialog ${dialog}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport, height: 900 });
        await openDialogUseCase(page, dialog);
        await prepareDeterministicPage(page, viewport);
        await page.addStyleTag({ content: HIDE_NAV_CSS });
        await expect(page).toHaveScreenshot(`dialog-${dialog}-${viewport}.png`, SHOT);
      });
    }
  });
}
