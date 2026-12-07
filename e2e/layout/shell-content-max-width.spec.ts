import { expect, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Largura do conteúdo (smarza/ng-smz#159). Até a 21.11.0, `.layout-main` passava a ter `1504px` fixos e centralizados
 * a partir de 1960px de viewport. Agora o conteúdo ocupa a área principal inteira em qualquer largura, e o token
 * `layout.content.maxWidth` (`--smz-layout-content-max-width`, padrão `none`) limita a largura com o conteúdo
 * centralizado, em qualquer viewport.
 *
 * A galeria roda com viewport de 1200px e o palco tem a largura da coluna, então as capturas não chegam aos
 * pontos de interesse. Aqui o palco da cena ocupa a viewport inteira (só a moldura de teste muda, nada da casca) e a
 * largura de `.layout-main` é medida em 1959, 1960 e 2560px, com e sem o token, nos modos de menu e com o
 * `contentPadding` por rota.
 */

function scene(name: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'layout-shell')).find((item) => item.scene === name);
  if (found == null) throw new Error(`Galeria: cena "${name}" da entrada layout-shell não está no manifesto.`);

  return found;
}

interface Measure {
  /** Largura de `.layout-main`. */
  main: number;
  /** Largura de conteúdo de `.layout-main-container` (sem o padding dele). */
  available: number;
  /** Espaço entre `.layout-main` e as bordas da área de conteúdo do container. */
  before: number;
  after: number;
  /** `padding-left` de `.layout-main` (o `contentPadding` da rota entra aqui). */
  paddingLeft: string;
}

/** Abre a cena com o palco do tamanho da viewport e, se pedido, o token no `<html>`, como faria o tema. */
async function measure(page: Page, sceneName: string, width: number, maxWidth: string | null): Promise<Measure> {
  await page.setViewportSize({ width, height: 900 });
  await openGalleryScene(page, scene(sceneName));
  const main = page.locator('[data-smz-gallery-layout-stage] .layout-main').first();
  await expect(main).toBeAttached();

  return main.evaluate((element, value) => {
    if (value != null) document.documentElement.style.setProperty('--smz-layout-content-max-width', value);
    const stage = element.closest<HTMLElement>('[data-smz-gallery-layout-stage]');
    if (stage == null) throw new Error('palco não encontrado');
    // Fora da coluna da galeria (um ancestral prende `position: fixed`), e por cima dos bindings de tamanho do palco.
    document.body.appendChild(stage);
    const frame = { 'position': 'fixed', 'left': '0', 'top': '0', 'width': '100vw', 'height': '100vh', 'max-width': 'none', 'z-index': '2147483000' };
    for (const [name, frameValue] of Object.entries(frame)) stage.style.setProperty(name, frameValue, 'important');

    const container = element.parentElement as HTMLElement;
    const style = getComputedStyle(container);
    const box = container.getBoundingClientRect();
    const left = box.left + parseFloat(style.paddingLeft) + parseFloat(style.borderLeftWidth);
    const right = box.right - parseFloat(style.paddingRight) - parseFloat(style.borderRightWidth);
    const rect = element.getBoundingClientRect();

    return { main: rect.width, available: right - left, before: rect.left - left, after: right - rect.right, paddingLeft: getComputedStyle(element).paddingLeft };
  }, maxWidth);
}

const WIDTHS = [1959, 1960, 2560];

test.describe('sem o token: largura inteira em qualquer viewport', () => {
  for (const name of ['default', 'menu-horizontal', 'menu-slim', 'route-full']) {
    test(`${name}: ocupa a área principal em 1959, 1960 e 2560px`, async ({ page }) => {
      const sizes: number[] = [];
      for (const width of WIDTHS) {
        const size = await measure(page, name, width, null);
        expect(Math.abs(size.main - size.available), `${name} em ${width}px`).toBeLessThanOrEqual(1);
        sizes.push(size.main);
      }
      // Não encolhe ao passar de 1959px para 1960px (até a 21.11.0 caía para 1504px).
      expect(sizes[1]).toBeGreaterThanOrEqual(sizes[0]);
      expect(sizes[2]).toBeGreaterThan(1504);
    });
  }
});

test.describe('com layout.content.maxWidth 1504px: limite centralizado em qualquer viewport', () => {
  for (const name of ['default', 'menu-horizontal', 'menu-slim', 'route-full']) {
    test(`${name}: 1504px centralizado em 1959, 1960 e 2560px`, async ({ page }) => {
      for (const width of WIDTHS) {
        const size = await measure(page, name, width, '1504px');
        expect(size.available, `${name} em ${width}px: área maior que o limite`).toBeGreaterThan(1504);
        expect(Math.abs(size.main - 1504), `${name} em ${width}px`).toBeLessThanOrEqual(1);
        expect(Math.abs(size.before - size.after), `${name} em ${width}px: centralizado`).toBeLessThanOrEqual(1);
      }
    });
  }
});

test('com layout.content.maxWidth none: largura inteira, igual ao padrão', async ({ page }) => {
  for (const width of WIDTHS) {
    const size = await measure(page, 'default', width, 'none');
    expect(Math.abs(size.main - size.available), `default em ${width}px`).toBeLessThanOrEqual(1);
  }
});

test('contentPadding da rota continua em .layout-main, dentro do limite', async ({ page }) => {
  const size = await measure(page, 'route-full', 2560, '1504px');
  // A cena `route-full` usa `contentPadding: '0'`: o estilo em linha continua valendo com o limite.
  expect(size.paddingLeft).toBe('0px');
  expect(Math.abs(size.main - 1504)).toBeLessThanOrEqual(1);
});
