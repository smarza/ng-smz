import { expect, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';
import { seedThemeMode } from '../helpers/theme';

/**
 * Modo escuro no valor inicial do signal de `withLayout` (smarza/ng-smz#101, `varejo-101-dark-inicial`). Um app que
 * restaura `darkTheme: true` do storage abria claro, com o alternador da topbar no estado "escuro": o `LayoutService`
 * só aplicava o modo nas mudanças seguintes do signal. A cena `dark-initial` do `layout-shell` nasce com
 * `darkTheme: true`; o demos fica no modo claro, então só o serviço do layout pode marcar o `<html>`.
 */

function scene(name: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'layout-shell')).find((item) => item.scene === name);
  if (found == null) throw new Error(`Galeria: cena "${name}" da entrada layout-shell não está no manifesto.`);

  return found;
}

test('darkTheme true no valor inicial aplica o modo escuro ao abrir, e o alternador continua trocando o modo', async ({ page }) => {
  await seedThemeMode(page, 'light');
  await openGalleryScene(page, scene('dark-initial'));

  const html = page.locator('html');
  const toggle = page.locator('[data-smz-gallery-layout-stage] .layout-topbar .layout-config-menu .layout-topbar-action').first();

  await expect(html).toHaveClass(/(^|\s)app-dark(\s|$)/);
  await expect(toggle.locator('i')).toHaveClass(/fa-moon/);

  // Mudanças seguintes do signal seguem com a transição de hoje.
  await toggle.click();
  await expect(html).not.toHaveClass(/(^|\s)app-dark(\s|$)/);
  await expect(toggle.locator('i')).toHaveClass(/fa-sun/);
});

test('sem darkTheme no valor inicial a casca não mexe no modo do documento', async ({ page }) => {
  await seedThemeMode(page, 'light');
  await openGalleryScene(page, scene('default'));

  await expect(page.locator('[data-smz-gallery-layout-stage] .layout-topbar')).toBeVisible();
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)app-dark(\s|$)/);
});
