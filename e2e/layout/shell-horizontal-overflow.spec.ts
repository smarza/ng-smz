import { expect, Locator, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Menu horizontal com grupos que não cabem na barra (smarza/ng-smz#101, `varejo-101-menu-horizontal`): a barra rola
 * na horizontal, o foco pelo teclado traz o grupo para a vista e o painel de um grupo abre inteiro, alinhado ao grupo,
 * sem ser cortado pela área que rola. Os painéis ficam dentro da viewport (`varejo-101-submenu-borda`): o do último grupo
 * do menu horizontal alinha à borda direita do grupo, e o do menu slim abre para cima perto da borda de baixo. E a seta
 * opcional do perfil na topbar (`varejo-101-topbar`).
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

  // Rolar a barra com o painel aberto leva o painel junto com o grupo (que continua com espaço para o painel à direita).
  await bar.evaluate((element) => { element.scrollLeft -= 120; });
  await expect.poll(async () => {
    const group = await item.locator('> a').boundingBox();
    const open = await panel.boundingBox();

    return Math.abs((open?.x ?? 0) - (group?.x ?? 1000));
  }).toBeLessThanOrEqual(1);
});

test.describe('viewport no ponto de quebra do menu (992px)', () => {
  test.use({ viewport: { width: 992, height: 720 } });

  test('menu horizontal: o painel do último grupo não passa da borda direita, alinhado à borda direita do grupo', async ({ page }) => {
    // `varejo-101-submenu-borda`: o painel alinhado à esquerda do último grupo saía da viewport, com as setas dos subníveis.
    await openGalleryScene(page, scene('layout-menu', 'horizontal-overflow'));
    const stage = galleryCase(page, 'painel de um grupo aberto').locator('[data-smz-gallery-layout-stage]');
    // Como no app: o palco cobre a largura da viewport, então a barra vai de uma borda à outra (a moldura do demos fica
    // por baixo). O palco tem `transform`: a barra (`position: fixed`) fica presa a ele.
    await stage.evaluate((element) => {
      const box = { position: 'fixed', top: '0', left: '0', width: '100vw', 'max-width': 'none', 'z-index': '2000' };
      // `important`: as classes utilitárias do palco (`relative`, `max-w-full`) vencem o estilo em linha comum.
      for (const [name, value] of Object.entries(box)) element.style.setProperty(name, value, 'important');
    });
    const bar = stage.locator('.layout-menu');
    const groups = bar.locator('> .layout-root-menuitem');
    await expect(groups).toHaveCount(8);

    // O último grupo vai para a borda direita da barra.
    const last = groups.last();
    await last.locator('> a').focus();
    await expect.poll(() => bar.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    // Espera a rolagem da barra parar (o grupo e o painel são medidos em momentos diferentes).
    await expect.poll(async () => {
      const before = await bar.evaluate((element) => element.scrollLeft);
      await page.waitForTimeout(100);

      return (await bar.evaluate((element) => element.scrollLeft)) === before;
    }).toBe(true);
    const panel = last.locator('> ul');
    const viewport = page.viewportSize()!;

    // Largura padrão (`15rem`) e a do relato (`layout.menu.horizontal.submenu.minWidth` em `18rem`).
    for (const minWidth of [null, '18rem']) {
      if (minWidth != null) await stage.evaluate((element, value) => element.style.setProperty('--smz-layout-menu-horizontal-submenu-min-width', value), minWidth);
      await last.locator('> a').click();
      await expect(panel).toBeVisible();
      const group = (await last.boundingBox())!;
      const box = (await panel.boundingBox())!;
      expect(group.x + box.width, `${minWidth ?? '15rem'}: alinhado à esquerda do grupo, o painel passaria da viewport`).toBeGreaterThan(viewport.width);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
      await expect.poll(async () => {
        const anchor = (await last.boundingBox())!;
        const open = (await panel.boundingBox())!;

        return Math.abs(open.x + open.width - (anchor.x + anchor.width));
      }).toBeLessThanOrEqual(1);
      // A última linha do painel recebe o clique: nada fora da viewport.
      await panel.locator('li').last().locator('> a').click({ trial: true });
      if (minWidth == null) {
        // Fecha para reabrir com a outra largura.
        await last.locator('> a').click();
        await expect(panel).toBeHidden();
      }
    }

    // Redimensionar a janela recalcula: mais estreita, o painel continua dentro dela.
    await page.setViewportSize({ width: 1000, height: 720 });
    await page.setViewportSize({ width: 992, height: 720 });
    await expect.poll(async () => {
      const open = (await panel.boundingBox())!;

      return open.x + open.width <= 992 && open.x >= 0;
    }).toBe(true);
  });

  test('menu slim: o painel de um item perto da borda de baixo abre para cima, dentro da viewport', async ({ page }) => {
    // Viewport baixa: o palco (altura 100vh) fica com o item "Tabelas de preço" perto da borda de baixo.
    await page.setViewportSize({ width: 992, height: 360 });
    await openGalleryScene(page, scene('layout-menu', 'slim'));
    const stage = galleryCase(page, 'menuMode slim').locator('[data-smz-gallery-layout-stage]');
    const item = stage.locator('.layout-menu > .layout-root-menuitem > ul > li').filter({ hasText: 'Tabelas de preço' });
    await item.evaluate((element) => element.scrollIntoView({ block: 'end' }));

    await item.locator('> a').click();
    const panel = item.locator('> ul');
    await expect(panel).toBeVisible();
    const itemBox = (await item.boundingBox())!;
    const box = (await panel.boundingBox())!;
    expect(itemBox.y + itemBox.height + box.height, 'abaixo do item o painel passaria da viewport').toBeGreaterThan(360);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(360);
    // Abre para cima: termina no topo do item.
    expect(Math.abs(box.y + box.height - itemBox.y)).toBeLessThanOrEqual(1);
    await panel.locator('li').last().locator('> a').click({ trial: true });
  });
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

test('menu horizontal: o painel aberto do grupo ativo começa na base da barra e não cobre o indicador (smarza/ng-smz#158)', async ({ page }) => {
  await openGalleryScene(page, scene('layout-menu', 'horizontal-active-indicator-open'));
  const stage = page.locator('[data-smz-gallery-layout-stage]').first();
  const bar = stage.locator('.layout-sidebar.layout-sidebar-horizontal');
  const group = stage.locator('.layout-menu > .layout-root-menuitem.layout-menuitem-route-active');
  const panel = group.locator('> ul');
  await expect(panel).toBeVisible();

  const barBox = (await bar.boundingBox())!;
  const groupBox = (await group.boundingBox())!;
  const panelBox = (await panel.boundingBox())!;
  // O grupo vai até a base da barra, e o painel começa nela.
  expect(Math.abs(groupBox.y + groupBox.height - (barBox.y + barBox.height))).toBeLessThanOrEqual(1);
  expect(panelBox.y).toBeGreaterThanOrEqual(barBox.y + barBox.height - 0.5);
  // O traço (sombra interna de 2px na base do grupo) não fica sob o painel: o ponto 1px acima da base é do grupo.
  const hit = await page.evaluate(([x, y]) => {
    const element = document.elementFromPoint(x, y);

    return element?.closest('.layout-root-menuitem > ul') != null;
  }, [panelBox.x + 4, barBox.y + barBox.height - 1]);
  expect(hit).toBe(false);
  expect(await group.evaluate((element) => getComputedStyle(element).boxShadow)).toContain('inset');
});
