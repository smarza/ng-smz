import { expect, Locator, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Menu horizontal com grupos que não cabem na barra (smarza/ng-smz#101, `varejo-101-menu-horizontal`): a barra rola
 * na horizontal, o foco pelo teclado traz o grupo para a vista e o painel de um grupo abre inteiro, alinhado ao grupo,
 * sem ser cortado pela área que rola. E a seta opcional do perfil na topbar (`varejo-101-topbar`).
 */

function scene(entryId: string, name: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === entryId)).find((item) => item.scene === name);
  if (found == null) throw new Error(`Galeria: cena "${name}" da entrada ${entryId} não está no manifesto.`);

  return found;
}

function galleryCase(page: Page, label: string): Locator {
  return page.locator('[data-smz-gallery-case]').filter({ has: page.locator('[data-smz-gallery-case-label]', { hasText: label }) }).first();
}

test('menu horizontal: a barra rola, o foco traz o grupo para a vista e o painel abre inteiro, alinhado ao grupo', async ({ page }) => {
  await openGalleryScene(page, scene('layout-menu', 'horizontal-overflow'));
  // Caso com o palco alto o bastante para o painel aberto.
  const stage = galleryCase(page, 'painel de um grupo aberto').locator('[data-smz-gallery-layout-stage]');
  const bar = stage.locator('.layout-menu');
  const groups = bar.locator('> .layout-root-menuitem > a');

  await expect(groups).toHaveCount(8);
  const overflow = await bar.evaluate((element) => ({ scroll: element.scrollWidth, client: element.clientWidth, wrap: getComputedStyle(element).flexWrap }));
  expect(overflow.scroll).toBeGreaterThan(overflow.client);
  expect(overflow.wrap).toBe('nowrap');
  // Nenhum grupo encolhe nem quebra de linha: todos têm a mesma altura do primeiro.
  const heights = await groups.evaluateAll((items) => items.map((group) => group.getBoundingClientRect().height));
  expect(new Set(heights.map((height) => Math.round(height))).size).toBe(1);

  // Foco pelo teclado no último grupo: a barra rola até ele, que fica inteiro dentro da área visível.
  const last = groups.last();
  await last.focus();
  await expect.poll(() => bar.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const barBox = await bar.boundingBox();
  const lastBox = await last.boundingBox();
  expect(lastBox!.x + lastBox!.width).toBeLessThanOrEqual(barBox!.x + barBox!.width + 1);
  expect(lastBox!.x).toBeGreaterThanOrEqual(barBox!.x - 1);

  // Com a barra rolada, o painel do grupo abre logo abaixo dele, na borda esquerda do grupo, mais alto que a barra.
  const item = bar.locator('> .layout-root-menuitem').nth(5);
  await item.locator('> a').click();
  const panel = item.locator('> ul');
  await expect(panel).toBeVisible();
  const groupBox = await item.locator('> a').boundingBox();
  const panelBox = await panel.boundingBox();
  expect(Math.abs(panelBox!.x - groupBox!.x)).toBeLessThanOrEqual(1);
  expect(panelBox!.y).toBeGreaterThanOrEqual(groupBox!.y + groupBox!.height - 1);
  expect(panelBox!.y + panelBox!.height).toBeGreaterThan(barBox!.y + barBox!.height);
  // O painel não é cortado pela área que rola: a sua última linha recebe o clique (teste de alvo do Playwright).
  await panel.locator('li').last().locator('> a').click({ trial: true });

  // Rolar a barra com o painel aberto leva o painel junto com o grupo.
  await bar.evaluate((element) => { element.scrollLeft = 0; });
  await expect.poll(async () => {
    const group = await item.locator('> a').boundingBox();
    const open = await panel.boundingBox();

    return Math.abs((open?.x ?? 0) - (group?.x ?? 1000));
  }).toBeLessThanOrEqual(1);
});

test('topbar: a seta do perfil só aparece com showCaret e abre o menu', async ({ page }) => {
  await openGalleryScene(page, scene('layout-topbar', 'default'));
  await expect(galleryCase(page, 'perfil com ícone').locator('.layout-topbar-profile-caret')).toHaveCount(0);

  await openGalleryScene(page, scene('layout-topbar', 'profile-caret'));
  const caret = galleryCase(page, 'showCaret com ícone').locator('.layout-topbar-profile-caret');
  await expect(caret).toBeVisible();
  await expect(caret).toHaveClass(/fa-angle-down/);
  await caret.click();
  await expect(page.getByRole('menuitem', { name: 'Meu perfil' }).first()).toBeVisible();
});
