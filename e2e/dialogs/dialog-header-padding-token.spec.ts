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

/**
 * Raiz de 14px no tema (`base.rootFontSize: 14`), como nos consumidores. O motor declara o padrão convertido dos
 * paddings do diálogo em `--smz-dynamic-dialog-*-padding-default`; a variável do token só existe quando o app a define,
 * então o `contentPadding` do builder continua valendo no cabeçalho e no rodapé como na 21.11.0.
 */
test.describe('raiz de 14px no tema (base.rootFontSize)', () => {
  type Sides = [number, number, number, number];

  async function parts(page: Page): Promise<{ header: Sides; footer: Sides; fontSize: number }> {
    const dialog = page.locator('.p-dialog').first();
    await expect(dialog.locator('.p-dialog-footer')).toBeVisible();

    return dialog.evaluate((node) => {
      const sides = (selector: string): Sides => {
        const style = getComputedStyle(node.querySelector(selector) as Element);

        return [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].map((value) => parseFloat(value)) as Sides;
      };

      return {
        header: sides('.p-dialog-header'),
        footer: sides('.p-dialog-footer'),
        fontSize: parseFloat(getComputedStyle(node.querySelector('.p-dialog-header') as Element).fontSize),
      };
    });
  }

  async function reopen(page: Page, trigger: string): Promise<void> {
    await page.locator('.p-dialog .p-dialog-footer button').first().click();
    await expect(page.locator('.p-dialog')).toHaveCount(0);
    await page.locator(`[data-smz-dialog-trigger="${trigger}"]`).click();
  }

  const close = (actual: Sides, expected: Sides): void => actual.forEach((value, index) => expect(value).toBeCloseTo(expected[index], 1));

  test('sem token: cabeçalho e rodapé como na 21.11.0, com padding(0.5em), o padrão do builder e sem padding', async ({ page }) => {
    await openGalleryScene(page, scene('root-font-14'));
    const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
    expect(rem).toBe(14);
    // O motor declarou só o padrão convertido; a variável do token não existe.
    const vars = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);

      return [style.getPropertyValue('--smz-dynamic-dialog-header-padding'), style.getPropertyValue('--smz-dynamic-dialog-header-padding-default').trim()];
    });
    expect(vars).toEqual(['', '1.42857rem 1.42857rem 0']);

    const half = await parts(page);
    const em = 0.5 * half.fontSize;
    close(half.header, [em, em, 0, em]);
    close(half.footer, [0, em, em, em]);

    await reopen(page, 'default');
    const builder = await parts(page);
    const big = 1.5 * builder.fontSize;
    close(builder.header, [big, big, 0, big]);
    close(builder.footer, [0, big, big, big]);

    // Sem contentPadding: o padrão do catálogo convertido para a raiz (1.25rem de 16px = 20px), como na 21.11.0.
    await reopen(page, 'none');
    const none = await parts(page);
    close(none.header, [20, 20, 0, 20]);
    close(none.footer, [0, 20, 20, 20]);
  });

  test('com o token definido pelo app (setVariable no <html>): o token vale em todos os lados, sobre o contentPadding', async ({ page }) => {
    await openGalleryScene(page, scene('root-font-14'));
    await page.evaluate(() => {
      document.documentElement.style.setProperty('--smz-dynamic-dialog-header-padding', '0.75rem 1rem');
      document.documentElement.style.setProperty('--smz-dynamic-dialog-footer-padding', '1rem');
    });
    try {
      await reopen(page, 'half-em');
      const half = await parts(page);
      close(half.header, [10.5, 14, 10.5, 14]);
      close(half.footer, [0, 14, 14, 14]);

      await reopen(page, 'none');
      const none = await parts(page);
      close(none.header, [10.5, 14, 10.5, 14]);
      close(none.footer, [0, 14, 14, 14]);
    }
    finally {
      await page.evaluate(() => {
        document.documentElement.style.removeProperty('--smz-dynamic-dialog-header-padding');
        document.documentElement.style.removeProperty('--smz-dynamic-dialog-footer-padding');
      });
    }
  });
});
