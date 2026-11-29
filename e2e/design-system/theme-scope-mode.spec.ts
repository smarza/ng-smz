import { Page, expect, test } from '@playwright/test';
import { parseCssColor } from '../helpers/color';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';
import { ThemeMode, seedThemeMode } from '../helpers/theme';

/**
 * Escopo `[smzTheme]` com `smzThemeMode` fixo (smarza/ng-smz#101, `varejo-101-escopo-claro`): o escopo declara os
 * valores do próprio modo e vence o modo da raiz nos dois sentidos. Cena `theme-scope` da entrada `card`.
 */

function scene(): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'card')).find((item) => item.scene === 'theme-scope');
  if (found == null) throw new Error('Galeria: cena "theme-scope" da entrada card não está no manifesto.');

  return found;
}

/** Variáveis e fundo calculados no escopo e na raiz. */
async function read(page: Page, mode: ThemeMode): Promise<{ scope: string[]; root: string[] }> {
  const scope = page.locator(`[data-smz-gallery-scope="${mode}"]`);
  await expect(scope).toHaveAttribute('data-smz-mode', mode);

  return scope.evaluate((element) => {
    const pick = (style: CSSStyleDeclaration): string[] => ['--smz-color-surface-1', '--smz-color-fg', '--smz-fg', '--smz-surface-0'].map((name) => style.getPropertyValue(name).trim());

    return { scope: [...pick(getComputedStyle(element)), getComputedStyle(element).backgroundColor], root: pick(getComputedStyle(document.documentElement)) };
  });
}

for (const app of ['light', 'dark'] as ThemeMode[]) {
  test(`app ${app}: escopo claro e escuro mostram o próprio modo`, async ({ page }) => {
    await seedThemeMode(page, app);
    await openGalleryScene(page, scene());

    const light = await read(page, 'light');
    const dark = await read(page, 'dark');
    // Canais de superfície e texto do preset padrão: claros no escopo claro, escuros no escuro.
    expect(light.scope.slice(0, 2)).toEqual(['255 255 255', '15 23 42']);
    expect(dark.scope.slice(0, 2)).toEqual(['15 23 42', '241 245 249']);
    // O alias completo é recalculado no escopo (não chega resolvido da raiz).
    expect(parseCssColor(light.scope[4])).toEqual([248, 250, 252]);
    expect(parseCssColor(dark.scope[4])).toEqual([2, 6, 23]);
    // A raiz continua no modo do app.
    expect(light.root[1]).toBe(app === 'dark' ? '241 245 249' : '15 23 42');
  });
}
