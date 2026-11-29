import { expect, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Casca antes da primeira navegação terminar (smarza/ng-smz#101): o `<app-layout>` monta só o `router-outlet` e o
 * loader. Topbar, menu, rodapé, slots e assistência só nascem depois que a rota é lida, para que uma rota inicial com
 * `data.layout.mode: 'none'` (login) nunca instancie um slot que faz requisição autenticada.
 *
 * O palco da galeria não navega: a cena `layout-shell?scene=pending-navigation` entrega ao `RouteLayoutService` um
 * roteador que ainda não navegou. A cena padrão, com o layout imposto por `set()`, é o contraponto.
 */

function shellScene(scene: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'layout-shell')).find((item) => item.scene === scene);
  if (found == null) throw new Error(`Galeria: cena "${scene}" da entrada layout-shell não está no manifesto.`);

  return found;
}

test('casca com navegação pendente: só o outlet e o loader', async ({ page }) => {
  await openGalleryScene(page, shellScene('pending-navigation'));
  const shell = page.locator('[data-smz-gallery-layout-stage] app-layout');
  await expect(shell).toHaveCount(1);

  await expect(shell.locator('router-outlet')).toHaveCount(1);
  await expect(shell.locator('app-loader')).toHaveCount(1);
  for (const piece of ['app-topbar', 'app-sidebar', 'app-footer', 'app-assistance']) {
    await expect(shell.locator(piece), `${piece} não pode nascer antes da primeira navegação`).toHaveCount(0);
  }
  await expect(shell.locator('.layout-wrapper')).toHaveClass(/layout-topbar-hidden/);
  await expect(shell.locator('.layout-wrapper')).toHaveClass(/layout-sidebar-hidden/);
});

test('casca com layout imposto por set(): renderiza inteira', async ({ page }) => {
  await openGalleryScene(page, shellScene('default'));
  const shell = page.locator('[data-smz-gallery-layout-stage] app-layout');

  for (const piece of ['app-topbar', 'app-sidebar', 'app-footer']) {
    await expect(shell.locator(piece)).toHaveCount(1);
  }
});
