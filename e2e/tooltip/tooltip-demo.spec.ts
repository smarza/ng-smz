import { expect, Locator, Page, test } from '@playwright/test';

/** ng-smz#88: novo `smzTooltip` (seta, animação, conteúdo rico, aquecimento, foco por teclado, overflow). */

function luminance([r, g, b]: number[]): number {
  const f = (v: number): number => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(a: number[], b: number[]): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const parse = (css: string): number[] => (css.match(/[\d.]+/g) ?? []).map(Number);

const tooltip = (page: Page): Locator => page.getByRole('tooltip');

/**
 * Hover em elemento que pode estar fora da tela: o demos usa `scroll-behavior: smooth`, e o hover do Playwright mira
 * no elemento enquanto ele ainda está andando. Rola primeiro, espera a posição parar e só então move o mouse.
 */
async function hoverSettled(host: Locator): Promise<void> {
  await host.scrollIntoViewIfNeeded();
  let previous = -1;
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const top = (await host.boundingBox())?.y ?? 0;
    if (top === previous) break;
    previous = top;
    await host.page().waitForTimeout(60);
  }
  await host.hover();
}

/** Tira o mouse de cima de qualquer host e espera a janela de aquecimento (500 ms) passar. */
async function coolDown(page: Page): Promise<void> {
  await page.mouse.move(2, 2);
  await expect(tooltip(page)).toHaveCount(0);
  await page.waitForTimeout(600);
}

test.describe('Tooltip demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tooltip');
    await expect(page.getByRole('heading', { name: 'Tooltip', level: 1 })).toBeVisible();
  });

  test('hover abre com seta e aria-describedby; sair fecha', async ({ page }) => {
    const host = page.getByTestId('tt-variant-dark');
    await host.hover();

    const tip = tooltip(page);
    await expect(tip).toHaveText('Variante dark');
    await expect(tip.locator('.smz-tooltip-arrow')).toHaveCount(1);
    await expect(tip).toHaveAttribute('data-side', 'top');
    await expect(host).toHaveAttribute('aria-describedby', (await tip.getAttribute('id'))!);

    await page.mouse.move(2, 2);
    await expect(tip).toHaveCount(0);
    await expect(host).not.toHaveAttribute('aria-describedby', /.+/);
  });

  for (const position of ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end']) {
    test(`posição ${position}: lado e seta apontando para o host`, async ({ page }) => {
      const host = page.getByTestId(`tt-pos-${position}`);
      await hoverSettled(host);
      const tip = tooltip(page);
      await expect(tip).toHaveText(`Tooltip em ${position}`);
      const side = position.split('-')[0];
      await expect(tip).toHaveAttribute('data-side', side);

      const hostBox = (await host.boundingBox())!;
      const tipBox = (await tip.boundingBox())!;
      const arrowBox = (await tip.locator('.smz-tooltip-arrow').boundingBox())!;
      const arrowCenter = { x: arrowBox.x + arrowBox.width / 2, y: arrowBox.y + arrowBox.height / 2 };

      if (side === 'top') expect(tipBox.y + tipBox.height).toBeLessThanOrEqual(hostBox.y);
      if (side === 'bottom') expect(tipBox.y).toBeGreaterThanOrEqual(hostBox.y + hostBox.height);
      if (side === 'left') expect(tipBox.x + tipBox.width).toBeLessThanOrEqual(hostBox.x);
      if (side === 'right') expect(tipBox.x).toBeGreaterThanOrEqual(hostBox.x + hostBox.width);

      // A seta fica dentro da extensão do host no eixo da borda (aponta para ele, mesmo em -start/-end).
      if (side === 'top' || side === 'bottom') {
        expect(arrowCenter.x).toBeGreaterThanOrEqual(hostBox.x);
        expect(arrowCenter.x).toBeLessThanOrEqual(hostBox.x + hostBox.width);
      }
      else {
        expect(arrowCenter.y).toBeGreaterThanOrEqual(hostBox.y);
        expect(arrowCenter.y).toBeLessThanOrEqual(hostBox.y + hostBox.height);
      }
    });
  }

  test('sem espaço em cima, inverte para baixo e a seta acompanha', async ({ page }) => {
    const host = page.getByTestId('tt-variant-dark');
    // Encosta o host no topo da janela: não cabe um tooltip acima dele.
    await host.evaluate((element) => {
      element.scrollIntoView({ block: 'start' });
      const top = element.getBoundingClientRect().top;
      if (top > 4) (element as HTMLElement).style.transform = `translateY(${4 - top}px)`;
      (element as HTMLElement).style.position = 'relative';
      (element as HTMLElement).style.zIndex = '9999';
    });
    await host.hover();

    const tip = tooltip(page);
    await expect(tip).toHaveAttribute('data-side', 'bottom');
    const hostBox = (await host.boundingBox())!;
    const arrowBox = (await tip.locator('.smz-tooltip-arrow').boundingBox())!;
    const tipBox = (await tip.boundingBox())!;
    expect(tipBox.y).toBeGreaterThanOrEqual(hostBox.y + hostBox.height);
    // Seta na borda de cima do tooltip (lado do host).
    expect(arrowBox.y).toBeLessThan(tipBox.y + 2);
  });

  test('foco por teclado abre sem clique; Esc fecha sem tirar o foco', async ({ page }) => {
    await page.getByTestId('tt-variant-dark').focus();
    await page.keyboard.press('Tab');

    const host = page.getByTestId('tt-variant-light');
    await expect(host).toBeFocused();
    const tip = tooltip(page);
    await expect(tip).toHaveText('Variante light');
    await expect(tip).toHaveAttribute('data-variant', 'light');

    await page.keyboard.press('Escape');
    await expect(tip).toHaveCount(0);
    await expect(host).toBeFocused();
  });

  test('tooltipEvent="hover" não abre no foco por teclado', async ({ page }) => {
    await page.getByTestId('tt-html').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('tt-hover-only')).toBeFocused();
    await page.waitForTimeout(500);
    await expect(tooltip(page)).toHaveCount(0);
  });

  test('aquecimento: o vizinho abre na hora e sem animação', async ({ page }) => {
    await coolDown(page);
    await hoverSettled(page.getByTestId('tt-tool-save'));
    const tip = tooltip(page);
    await expect(tip).toContainText('Salvar');
    await expect(tip).toHaveAttribute('data-instant', 'false');

    await hoverSettled(page.getByTestId('tt-tool-undo'));
    await expect(tip).toContainText('Desfazer', { timeout: 150 });
    await expect(tip).toHaveAttribute('data-instant', 'true');
    await expect(tip).toHaveCount(1);
  });

  test('atalho de teclado em chips, título + descrição', async ({ page }) => {
    await hoverSettled(page.getByTestId('tt-tool-redo'));
    const tip = tooltip(page);
    await expect(tip.locator('[data-part="text"]')).toHaveText('Refazer');
    await expect(tip.locator('kbd')).toHaveText(['Ctrl', 'Shift', 'Z']);

    await hoverSettled(page.getByTestId('tt-title'));
    await expect(tip.locator('[data-part="title"]')).toHaveText('Exportar para Excel');
    await expect(tip.locator('[data-part="text"]')).toHaveText('Gera um arquivo .xlsx com os filtros atuais.');
  });

  test('template: o mouse entra no tooltip sem fechar e o link é clicável', async ({ page }) => {
    await hoverSettled(page.getByTestId('tt-template'));
    const tip = tooltip(page);
    await expect(tip).toContainText('Sincronização');

    const link = page.getByTestId('tt-template-link');
    await link.hover();
    await page.waitForTimeout(300);
    await expect(tip).toBeVisible();
    await link.click();
    await expect(page.getByTestId('tt-template-clicks')).toHaveText('1');
    await expect(tip).toBeVisible();

    await page.mouse.move(2, 2);
    await expect(tip).toHaveCount(0);
  });

  test('tooltipOnOverflow só mostra quando o texto está cortado', async ({ page }) => {
    await hoverSettled(page.getByTestId('tt-overflow-long'));
    await expect(tooltip(page)).toContainText('Plataforma de produção P-76');

    await coolDown(page);
    await hoverSettled(page.getByTestId('tt-overflow-short'));
    await page.waitForTimeout(600);
    await expect(tooltip(page)).toHaveCount(0);
  });

  test('botão desabilitado: tooltip no wrapper, por hover e por teclado', async ({ page }) => {
    const wrapper = page.getByTestId('tt-disabled-wrapper');
    await hoverSettled(wrapper);
    await expect(tooltip(page)).toHaveText('Preencha os campos obrigatórios para salvar');

    await coolDown(page);
    await page.getByTestId('tt-overflow-short').click();
    await page.mouse.move(2, 2);
    await page.keyboard.press('Tab');
    await expect(wrapper).toBeFocused();
    await expect(tooltip(page)).toHaveText('Preencha os campos obrigatórios para salvar');
  });

  test('opções: tooltipStyleClass, sem seta, HTML, tooltipOptions, desligado', async ({ page }) => {
    const tip = tooltip(page);

    await hoverSettled(page.getByTestId('tt-style-class'));
    await expect(tip).toHaveClass(/tt-demo-custom/);
    await expect(tip).toHaveCSS('font-style', 'italic');

    await hoverSettled(page.getByTestId('tt-no-arrow'));
    await expect(tip).toHaveText('tooltipArrow=false');
    await expect(tip.locator('.smz-tooltip-arrow')).toHaveCount(0);

    await hoverSettled(page.getByTestId('tt-html'));
    await expect(tip.locator('b')).toHaveText('negrito');

    await hoverSettled(page.getByTestId('tt-grouped'));
    await expect(tip).toHaveAttribute('data-side', 'right');
    await expect(tip).toHaveAttribute('data-variant', 'light');
    await expect(tip.locator('[data-part="title"]')).toHaveText('tooltipOptions');

    await coolDown(page);
    await hoverSettled(page.getByTestId('tt-disabled'));
    await page.waitForTimeout(600);
    await expect(tip).toHaveCount(0);
  });

  test('appTooltipTouchSupport continua abrindo no foco (clique/toque)', async ({ page }) => {
    const icon = page.getByTestId('tt-touch-support');
    await expect(icon).toHaveAttribute('tabindex', '0');
    await icon.click();
    await expect(tooltip(page)).toContainText('appTooltipTouchSupport');
    await page.getByRole('heading', { name: 'Opções' }).click();
    await expect(tooltip(page)).toHaveCount(0);
  });

  for (const dark of [false, true]) {
    test(`contraste AA nas variantes e severidades (${dark ? 'dark' : 'light'})`, async ({ page }) => {
      await page.evaluate((isDark) => document.documentElement.classList.toggle('app-dark', isDark), dark);
      const hosts = ['tt-variant-dark', 'tt-variant-light', 'tt-severity-primary', 'tt-severity-secondary', 'tt-severity-success', 'tt-severity-warning', 'tt-severity-danger'];
      for (const id of hosts) {
        await page.getByTestId(id).hover();
        const tip = tooltip(page);
        await expect(tip).toBeVisible();
        const { color, background } = await tip.evaluate((el) => {
          const style = getComputedStyle(el);
          return { color: style.color, background: style.backgroundColor };
        });
        expect(parse(background)[3] ?? 1, `${id}: fundo opaco`).toBe(1);
        expect(ratio(parse(color), parse(background)), `${id}: ${color} sobre ${background}`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }

  test('prefers-reduced-motion: sem animação', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await coolDown(page);
    await hoverSettled(page.getByTestId('tt-variant-dark'));
    const tip = tooltip(page);
    await expect(tip).toBeVisible();
    await expect(tip).toHaveCSS('animation-name', 'none');
  });

  test('animação de entrada quando não há restrição de movimento', async ({ page }) => {
    await coolDown(page);
    await hoverSettled(page.getByTestId('tt-variant-dark'));
    const tip = tooltip(page);
    await expect(tip).toBeVisible();
    await expect(tip).not.toHaveCSS('animation-name', 'none');
    await expect(tip).toHaveCSS('animation-duration', '0.12s');
  });
});

test.describe('Tooltip em tela de toque', () => {
  test.use({ hasTouch: true });

  test('toque longo abre; tocar fora fecha', async ({ page }) => {
    await page.goto('/tooltip');
    const host = page.getByTestId('tt-variant-dark');
    await host.scrollIntoViewIfNeeded();

    // Toque curto não abre.
    await host.dispatchEvent('touchstart');
    await host.dispatchEvent('touchend');
    await page.waitForTimeout(600);
    await expect(tooltip(page)).toHaveCount(0);

    await host.dispatchEvent('touchstart');
    await expect(tooltip(page)).toHaveText('Variante dark');
    await host.dispatchEvent('touchend');
    await expect(tooltip(page)).toBeVisible();

    await page.getByRole('heading', { name: 'Tooltip', level: 1 }).dispatchEvent('touchstart');
    await expect(tooltip(page)).toHaveCount(0);
  });
});
