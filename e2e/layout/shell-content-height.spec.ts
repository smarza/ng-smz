import { expect, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Altura da área de conteúdo (smarza/ng-smz#101, `varejo-101-altura-conteudo`). Como no `.layout-content-container`
 * do `new-athena`, `.layout-main` tem base flexível definida: um filho com `height: 100%` ocupa a área esticada
 * (antes ficava da altura do próprio conteúdo), e um conteúdo mais alto que a tela continua crescendo a página, com o
 * rodapé depois dele. O palco da galeria não tem rota filha: o teste põe o conteúdo em `.layout-main`.
 */

function scene(name: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'layout-shell')).find((item) => item.scene === name);
  if (found == null) throw new Error(`Galeria: cena "${name}" da entrada layout-shell não está no manifesto.`);

  return found;
}

/** Acrescenta um filho a `.layout-main` do palco e devolve as medidas em pixels. */
async function measure(page: Page, childHeight: string): Promise<{ main: number; child: number; container: number; viewport: number; footerTop: number | null; childBottom: number }> {
  const main = page.locator('[data-smz-gallery-layout-stage] .layout-main').first();
  await expect(main).toBeVisible();

  return main.evaluate((element, height) => {
    const child = document.createElement('div');
    child.setAttribute('data-test-content', '');
    child.style.height = height;
    element.prepend(child);
    const style = getComputedStyle(element);
    const content = element.getBoundingClientRect().height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const footer = element.parentElement?.querySelector('app-footer');

    return {
      main: content,
      child: child.getBoundingClientRect().height,
      container: element.parentElement?.getBoundingClientRect().height ?? 0,
      viewport: window.innerHeight,
      footerTop: footer?.getBoundingClientRect().top ?? null,
      childBottom: child.getBoundingClientRect().bottom,
    };
  }, childHeight);
}

for (const name of ['default', 'overlay', 'menu-horizontal', 'menu-slim', 'route-full', 'route-menu-only', 'route-topbar-only']) {
  test(`${name}: filho com height 100% ocupa a área de conteúdo`, async ({ page }) => {
    await openGalleryScene(page, scene(name));
    const size = await measure(page, '100%');

    expect(size.main).toBeGreaterThan(0);
    expect(Math.abs(size.child - size.main)).toBeLessThanOrEqual(1);
  });
}

test('conteúdo mais alto que a tela cresce a página, com o rodapé depois dele', async ({ page }) => {
  await openGalleryScene(page, scene('default'));
  const size = await measure(page, '3000px');

  expect(size.child).toBe(3000);
  expect(size.container).toBeGreaterThan(size.viewport + 2000);
  expect(size.footerTop).not.toBeNull();
  expect(size.footerTop!).toBeGreaterThanOrEqual(size.childBottom);
});
