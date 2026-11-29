import { expect, Locator, Page, test } from '@playwright/test';
import { GALLERY_MANIFEST, GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * Loader da casca e carregamento global do core (smarza/ng-smz#101, m10-f16): com `withLoader()`, o `<app-loader>`
 * segue `ApplicationSelectors.globalIsLoading`, que o interceptor de requisições pendentes liga e desliga. As fontes
 * somam: o loader fica visível enquanto qualquer uma o pede, e desligar uma não esconde o loader que outra mantém.
 * Na carga inicial o fundo é `layout.preloader.background` (opaco); depois dela, `layout.preloader.overlay.background`
 * (translúcido), sempre bloqueando cliques.
 *
 * A cena `layout-shell?scene=loader-sources` monta a casca com um roteador próprio que ainda não navegou e botões que
 * despacham `StartGlobalLoading` / `StopGlobalLoading` na store do demos, chamam `show()` / `hide()` e encerram a
 * primeira navegação (`NavigationEnd`).
 */

type LoaderAction = 'global-start' | 'global-stop' | 'show' | 'hide' | 'navigation-end';

/** Padrões do tema: `layout.preloader.background` e `layout.preloader.overlay.background`. */
const INITIAL_BACKGROUND = 'rgb(237, 241, 245)';
const OVERLAY_BACKGROUND = 'rgba(0, 0, 0, 0.5)';

function shellScene(scene: string): GalleryScene {
  const found = listGalleryScenes(GALLERY_MANIFEST.filter((entry) => entry.id === 'layout-shell')).find((item) => item.scene === scene);
  if (found == null) throw new Error(`Galeria: cena "${scene}" da entrada layout-shell não está no manifesto.`);

  return found;
}

async function act(page: Page, action: LoaderAction): Promise<void> {
  await page.locator(`[data-smz-gallery-loader-sources] [data-smz-gallery-loader-action="${action}"]`).click();
}

function loaderOf(page: Page): Locator {
  return page.locator('[data-smz-gallery-loader-sources] [data-smz-part="loader"]');
}

async function expectInitial(loader: Locator): Promise<void> {
  await expect(loader).toBeVisible();
  await expect(loader).toHaveAttribute('data-state', 'initial');
  await expect(loader).toHaveCSS('background-color', INITIAL_BACKGROUND);
}

async function expectOverlay(loader: Locator): Promise<void> {
  await expect(loader).toBeVisible();
  await expect(loader).toHaveAttribute('data-state', 'overlay');
  await expect(loader).toHaveCSS('background-color', OVERLAY_BACKGROUND);
}

test.beforeEach(async ({ page }) => {
  await openGalleryScene(page, shellScene('loader-sources'));
  await expect(page.locator('[data-smz-gallery-loader-sources] app-layout')).toHaveCount(1);
  // Carga inicial: o `<app-loader>` a liga ao nascer, porque o roteador da cena ainda não navegou.
  await expectInitial(loaderOf(page));
});

test.afterEach(async ({ page }) => {
  // A store do demos é compartilhada: não deixa o carregamento global ligado para o próximo teste.
  await act(page, 'global-stop');
});

test('carregamento global depois da primeira navegação mostra e esconde o loader, com o fundo translúcido', async ({ page }) => {
  const loader = loaderOf(page);
  await act(page, 'navigation-end');
  await expect(loader).toHaveCount(0);

  await act(page, 'global-start');
  await expectOverlay(loader);
  await expect(loader.locator('[data-smz-part="title"]')).toHaveText('Carregando...');

  // A camada cobre a casca e bloqueia cliques: o ponto central do palco é do loader.
  const covered = await loader.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 4);

    return hit != null && element.contains(hit);
  });
  expect(covered).toBe(true);

  await act(page, 'global-stop');
  await expect(loader).toHaveCount(0);
});

test('show() explícito sobrevive ao StopGlobalLoading, e hide() não esconde o carregamento global', async ({ page }) => {
  const loader = loaderOf(page);
  await act(page, 'navigation-end');
  await expect(loader).toHaveCount(0);

  // show() do app, depois carregamento global que liga e desliga: o show() continua valendo.
  await act(page, 'show');
  await expectOverlay(loader);
  await act(page, 'global-start');
  await act(page, 'global-stop');
  await expectOverlay(loader);
  await act(page, 'hide');
  await expect(loader).toHaveCount(0);

  // Carregamento global ligado: hide() do app (sem show() antes) não esconde o loader.
  await act(page, 'global-start');
  await expectOverlay(loader);
  await act(page, 'hide');
  await expectOverlay(loader);
  await act(page, 'global-stop');
  await expect(loader).toHaveCount(0);
});

test('carga inicial e carregamento global juntos: o fundo da carga inicial vale até ela terminar', async ({ page }) => {
  const loader = loaderOf(page);

  // Global ligado durante a carga inicial: o fundo continua o da carga inicial.
  await act(page, 'global-start');
  await expectInitial(loader);

  // Fim da carga inicial com o global ainda ligado: o loader fica, agora translúcido.
  await act(page, 'navigation-end');
  await expectOverlay(loader);

  await act(page, 'global-stop');
  await expect(loader).toHaveCount(0);
});

test('hide() durante a carga inicial não esconde o loader de entrada', async ({ page }) => {
  const loader = loaderOf(page);
  await act(page, 'hide');
  await act(page, 'global-start');
  await act(page, 'global-stop');
  await expectInitial(loader);

  await act(page, 'navigation-end');
  await expect(loader).toHaveCount(0);
});
