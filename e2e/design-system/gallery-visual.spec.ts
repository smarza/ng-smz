import { expect, test } from '@playwright/test';
import { GALLERY_FIXED_NOW, GALLERY_HIDE_CHROME_CSS, GALLERY_SHOT, GALLERY_VIEWPORT, forceGalleryPseudoStates, listGalleryScenes, openGalleryScene } from '../helpers/gallery';
import { prepareDeterministicPage } from '../helpers/geometry';
import { ThemeMode, seedThemeMode } from '../helpers/theme';

/**
 * Regressão visual do Design System (ng-smz#89): uma captura por cena da galeria de referência, em claro e escuro.
 * Baselines por plataforma em `e2e/design-system/__screenshots__/`.
 *
 * As baselines foram gravadas antes da migração dos componentes para tokens: uma diferença aqui é regressão,
 * não motivo para atualizar. Só entram capturas novas (entrada ou cena nova da galeria).
 * Gravar as novas: `npx playwright test e2e/design-system/gallery-visual.spec.ts --update-snapshots=missing`.
 */

// Opções de captura, CSS que esconde a moldura do demos e relógio fixo ficam em `helpers/gallery.ts`, compartilhados com `preset-visual.spec.ts`.

const MODES: ThemeMode[] = ['light', 'dark'];

for (const mode of MODES) {
  test.describe(`galeria @${mode}`, () => {
    for (const scene of listGalleryScenes()) {
      test(scene.name, async ({ page }) => {
        await page.clock.setFixedTime(GALLERY_FIXED_NOW);
        await seedThemeMode(page, mode);
        await openGalleryScene(page, scene);
        await prepareDeterministicPage(page, GALLERY_VIEWPORT);
        await page.addStyleTag({ content: GALLERY_HIDE_CHROME_CSS });
        await forceGalleryPseudoStates(page);
        await expect(page).toHaveScreenshot(`gallery-${scene.name}-${mode}.png`, GALLERY_SHOT);
      });
    }
  });
}
