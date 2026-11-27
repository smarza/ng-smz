import { expect, test } from '@playwright/test';
import { GALLERY_FIXED_NOW, GALLERY_HIDE_CHROME_CSS, GALLERY_SHOT, GALLERY_VIEWPORT, GalleryScene, forceGalleryPseudoStates, listGalleryScenes, openGalleryScene } from '../helpers/gallery';
import { prepareDeterministicPage } from '../helpers/geometry';
import { THEME_PRESETS, seedThemeMode, seedThemePreset } from '../helpers/theme';

/**
 * Regressão visual dos presets de tema (ng-smz#99): algumas cenas da galeria com cada preset do kit que não é o
 * padrão, no modo claro. O preset padrão já é coberto por `gallery-visual.spec.ts`.
 * Baselines por plataforma em `e2e/design-system/__screenshots__/`.
 * Gravar as novas: `npx playwright test e2e/design-system/preset-visual.spec.ts --update-snapshots=missing`.
 */

/** Cenas que mostram o que um preset muda: primária, superfícies, texto, bordas e raios, nos controles e na casca. */
const SCENES = ['button', 'input', 'card', 'layout-shell', 'layout-topbar'];

const PRESETS = THEME_PRESETS.filter((name) => name !== 'default');

for (const preset of PRESETS) {
  test.describe(`preset ${preset} @light`, () => {
    for (const name of SCENES) {
      test(name, async ({ page }) => {
        const scene = listGalleryScenes().find((candidate) => candidate.name === name) as GalleryScene;
        expect(scene, `cena "${name}" não existe na galeria`).toBeDefined();
        await page.clock.setFixedTime(GALLERY_FIXED_NOW);
        await seedThemeMode(page, 'light');
        await seedThemePreset(page, preset);
        await openGalleryScene(page, scene);
        await prepareDeterministicPage(page, GALLERY_VIEWPORT);
        await page.addStyleTag({ content: GALLERY_HIDE_CHROME_CSS });
        await forceGalleryPseudoStates(page);
        await expect(page).toHaveScreenshot(`preset-${preset}-${name}.png`, GALLERY_SHOT);
      });
    }
  });
}
