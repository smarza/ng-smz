import { expect, test } from '@playwright/test';
import { GALLERY_VIEWPORT, forceGalleryPseudoStates, listGalleryScenes, openGalleryScene } from '../helpers/gallery';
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

/**
 * Tolerância: 0,02 por pixel (o padrão do Playwright, 0,2, deixa passar troca real de cor) e até 16 pixels por captura.
 * Com zero pixels, cenas com várias camadas sobrepostas (pilha de toasts) falham de vez em quando por 5 pixels de
 * antialiasing na borda; qualquer mudança real de cor, borda ou texto passa muito de 16 pixels.
 */
const SHOT = { animations: 'disabled' as const, caret: 'hide' as const, maxDiffPixels: 16, threshold: 0.02, fullPage: true };

/** A moldura do demos (cabeçalho, menu, índice) não faz parte da galeria; o espaço dela continua no layout. */
const HIDE_CHROME_CSS = '.demos-header, .demos-sidebar, smz-faqs { visibility: hidden !important; }';

const MODES: ThemeMode[] = ['light', 'dark'];

/** Relógio fixo: o calendário marca "hoje" e a captura não pode depender do dia em que roda. */
const FIXED_NOW = new Date('2026-03-10T12:00:00');

for (const mode of MODES) {
  test.describe(`galeria @${mode}`, () => {
    for (const scene of listGalleryScenes()) {
      test(scene.name, async ({ page }) => {
        await page.clock.setFixedTime(FIXED_NOW);
        await seedThemeMode(page, mode);
        await openGalleryScene(page, scene);
        await prepareDeterministicPage(page, GALLERY_VIEWPORT);
        await page.addStyleTag({ content: HIDE_CHROME_CSS });
        await forceGalleryPseudoStates(page);
        await expect(page).toHaveScreenshot(`gallery-${scene.name}-${mode}.png`, SHOT);
      });
    }
  });
}
