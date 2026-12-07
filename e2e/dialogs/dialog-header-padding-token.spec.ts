import { expect, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Padding do cabeçalho do diálogo do core (smarza/ng-smz#160). Até a 21.11.0 o `SmzDialogsService` escrevia em linha
 * `padding: contentPadding` e `padding-bottom: 0` no cabeçalho, o que vencia `dynamicDialog.header.padding`: num
 * cabeçalho pintado pelo tema, o título encostava na base da faixa. Agora o token, definido no tema, manda em todos os
 * lados; sem ele o cabeçalho mede o mesmo de antes (`contentPadding` no topo e nas laterais, base 0).
 */

function scene(name: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'smz-dialogs')).find((item) => item.scene === name);
  if (found == null) throw new Error(`Galeria: cena "${name}" da entrada smz-dialogs não está no manifesto.`);

  return found;
}

interface HeaderBox {
  padding: [number, number, number, number];
  height: number;
  titleTop: number;
  titleBottom: number;
  fontSize: number;
}

async function header(page: Page, sceneName: string): Promise<HeaderBox> {
  await openGalleryScene(page, scene(sceneName));
  const element = page.locator('.p-dialog .p-dialog-header').first();
  await expect(element).toBeVisible();

  return element.evaluate((node) => {
    const style = getComputedStyle(node);
    const box = node.getBoundingClientRect();
    const title = node.querySelector('.p-dialog-title')?.getBoundingClientRect();

    return {
      padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].map((value) => parseFloat(value)) as [number, number, number, number],
      height: box.height,
      titleTop: (title?.top ?? box.top) - box.top,
      titleBottom: box.bottom - (title?.bottom ?? box.bottom),
      fontSize: parseFloat(style.fontSize),
    };
  });
}

test('tema com dynamicDialog.header.padding: o token vale em todos os lados, base incluída, sobre o contentPadding', async ({ page }) => {
  const box = await header(page, 'header-token');
  const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

  // Cena: `dynamicDialog.header.padding: '0.75rem 1rem'` com o `contentPadding` padrão do builder (1.5em).
  expect(box.padding).toEqual([0.75 * rem, 1 * rem, 0.75 * rem, 1 * rem]);
  // Título centrado na faixa pintada.
  expect(Math.abs(box.titleTop - box.titleBottom)).toBeLessThanOrEqual(1);
});

test('sem o token no tema: cabeçalho como na 21.11.0 (contentPadding no topo e nas laterais, base 0)', async ({ page }) => {
  const box = await header(page, 'message');
  const contentPadding = 1.5 * box.fontSize;

  expect(box.padding[2]).toBe(0);
  expect(box.padding[0]).toBeCloseTo(contentPadding, 1);
  expect(box.padding[1]).toBeCloseTo(contentPadding, 1);
  expect(box.padding[3]).toBeCloseTo(contentPadding, 1);
});

test('sem contentPadding nem token: padrão do token, 1.25rem no topo e nas laterais e base 0', async ({ page }) => {
  const box = await header(page, 'css-padding-hover');
  const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

  expect(box.padding).toEqual([1.25 * rem, 1.25 * rem, 0, 1.25 * rem]);
});
