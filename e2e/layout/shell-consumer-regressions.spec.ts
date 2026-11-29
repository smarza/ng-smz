import { expect, Locator, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Diferenças da casca nova apontadas na comparação de telas de um app migrado do `new-athena` (smarza/ng-smz#101):
 * - menu horizontal: só o grupo da raiz que contém a rota ativa fica destacado, também com `routerLink` em texto;
 * - gaveta do menu móvel (menu horizontal, abaixo de 992px) abre abaixo da topbar, com o alternador alcançável;
 * - o botão "⋮" (menu móvel das ações) só aparece quando há `menuItems`;
 * - o popup do perfil abre abaixo da topbar, não por cima dela.
 */

function scene(entryId: string, name: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === entryId)).find((item) => item.scene === name);
  if (found == null) throw new Error(`Galeria: cena "${name}" da entrada ${entryId} não está no manifesto.`);

  return found;
}

function galleryCase(page: Page, label: string): Locator {
  return page.locator('[data-smz-gallery-case]').filter({ has: page.locator('[data-smz-gallery-case-label]', { hasText: label }) }).first();
}

test('menu horizontal: só o grupo que contém a rota ativa fica destacado (routerLink em texto)', async ({ page }) => {
  await openGalleryScene(page, scene('layout-menu', 'horizontal-string-links'));

  const active = page.locator('[data-smz-gallery-layout-stage] .layout-menu > .layout-root-menuitem.layout-menuitem-route-active > a');
  await expect(active).toHaveText(['Cadastros']);
});

test.describe('viewport de celular', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('menu horizontal: a gaveta abre abaixo da topbar e o alternador continua alcançável', async ({ page }) => {
    await openGalleryScene(page, scene('layout-shell', 'menu-horizontal'));
    const stage = page.locator('[data-smz-gallery-layout-stage]');
    const toggle = stage.locator('.layout-topbar .layout-menu-button');

    await toggle.click();
    await expect(stage.locator('.layout-wrapper')).toHaveClass(/layout-mobile-active/);
    // Espera o deslize da gaveta terminar.
    await expect.poll(async () => (await stage.locator('.layout-sidebar').boundingBox())?.x ?? -1).toBeGreaterThanOrEqual((await stage.boundingBox())?.x ?? 0);

    const topbar = await stage.locator('.layout-topbar').boundingBox();
    const sidebar = await stage.locator('.layout-sidebar').boundingBox();
    expect(topbar).not.toBeNull();
    expect(sidebar).not.toBeNull();
    expect(sidebar!.y).toBeGreaterThanOrEqual(topbar!.y + topbar!.height - 1);

    // Nada (gaveta ou máscara) cobre o alternador: o clique nele fecha a gaveta.
    await toggle.click();
    await expect(stage.locator('.layout-wrapper')).not.toHaveClass(/layout-mobile-active/);
  });

  test('topbar: o botão do menu móvel das ações só aparece com menuItems', async ({ page }) => {
    await openGalleryScene(page, scene('layout-topbar', 'default'));

    await expect(galleryCase(page, 'só logotipo').locator('.layout-topbar-menu-button')).toHaveCount(0);
    await expect(galleryCase(page, 'perfil com ícone').locator('.layout-topbar-menu-button')).toHaveCount(0);
    await expect(galleryCase(page, 'menuItems (ícone; rótulo só no menu móvel)').locator('.layout-topbar-menu-button')).toBeVisible();
  });
});

test('topbar: o popup do perfil abre abaixo da topbar', async ({ page }) => {
  await openGalleryScene(page, scene('layout-topbar', 'profile'));
  const stage = galleryCase(page, 'profileMessage e username (texto fixo) com ícone').locator('[data-smz-gallery-layout-stage]');

  for (const trigger of ['.layout-topbar-profile-text', '.layout-config-menu > button.layout-topbar-action']) {
    await stage.locator(trigger).click();
    const popup = page.locator('.cdk-overlay-container [role="menu"]');
    await expect(popup).toBeVisible();

    const topbar = await stage.locator('.layout-topbar').boundingBox();
    const panel = await popup.boundingBox();
    expect(panel!.y, `popup aberto por ${trigger}`).toBeGreaterThanOrEqual(topbar!.y + topbar!.height - 1);

    // Novo clique no mesmo gatilho fecha o popup.
    await stage.locator(trigger).click();
    await expect(popup).toHaveCount(0);
  }
});
