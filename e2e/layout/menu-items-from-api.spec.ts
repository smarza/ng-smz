import { expect, Locator, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GALLERY_ROUTE_PATH, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Menu com a forma dos menus que vêm de uma API (smarza/ng-smz#101), na cena `layout-menu?scene=menu-from-api`:
 * - folha com `routerLink` e `items: []` é item final: link com `href`, sem seta de submenu nem `<ul>` vazio;
 * - `queryParams` vão como parâmetros de matriz (`/rota;queryType=A`), como nos layouts do core, e o item só fica
 *   `active-route` com os mesmos parâmetros.
 */

const PATH = `${GALLERY_ROUTE_PATH}/layout-menu`;

function menuScene(): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'layout-menu')).find((scene) => scene.scene === 'menu-from-api');
  if (found == null) throw new Error('Galeria: cena "menu-from-api" da entrada layout-menu não está no manifesto.');

  return found;
}

function item(page: Page, label: string): Locator {
  return page.locator('[data-smz-gallery-layout-stage] .layout-menu li').filter({ has: page.locator(':scope > a', { hasText: label }) }).first();
}

test('folha com items vazio é item final e queryParams viram parâmetros de matriz', async ({ page }) => {
  await openGalleryScene(page, menuScene());

  const categorias = item(page, 'Categorias');
  await expect(categorias.locator(':scope > a')).toHaveAttribute('href', PATH);
  await expect(categorias.locator('.layout-submenu-toggler')).toHaveCount(0);
  await expect(categorias.locator(':scope > ul')).toHaveCount(0);

  await expect(item(page, 'Consulta A').locator(':scope > a')).toHaveAttribute('href', `${PATH};queryType=A`);
  await expect(item(page, 'Consulta B').locator(':scope > a')).toHaveAttribute('href', `${PATH};queryType=B;group=Piping`);

  // Sem parâmetros de matriz na URL, só o item sem `queryParams` é a rota ativa.
  await expect(page.locator('[data-smz-gallery-layout-stage] .layout-menu a.active-route')).toHaveText(['Categorias']);
});

test('item ativo compara os parâmetros de matriz exatamente', async ({ page }) => {
  await page.goto(`${PATH};queryType=A?scene=menu-from-api`);
  await page.locator('[data-smz-gallery-entry][data-smz-gallery-ready]').waitFor({ state: 'attached' });

  const active = page.locator('[data-smz-gallery-layout-stage] .layout-menu a.active-route');
  await expect(active).toHaveText(['Categorias', 'Consulta A']);
});

test('clique no item com queryParams navega com parâmetros de matriz', async ({ page }) => {
  await openGalleryScene(page, menuScene());
  await item(page, 'Consulta B').locator(':scope > a').click();
  await expect(page).toHaveURL((url) => url.pathname === `${PATH};queryType=B;group=Piping` && url.search === '');
});
