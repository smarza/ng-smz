import { expect, Locator, Page, test } from '@playwright/test';

const KIT_TYPES = ['success', 'info', 'warn', 'error', 'secondary', 'contrast'];
const ASSERTIVE = ['warn', 'error'];
const CORE_TYPES: Array<[string, string]> = [
  ['core-success', 'ToastActions.success'],
  ['core-info', 'ToastActions.info'],
  ['core-warning', 'ToastActions.warning'],
  ['core-error', 'ToastActions.error'],
  ['core-custom', 'PV-006767'],
  ['core-service', 'ToastService.add'],
];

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

async function setTheme(page: Page, dark: boolean): Promise<void> {
  await page.evaluate((isDark) => document.documentElement.classList.toggle('app-dark', isDark), dark);
}

/** Todos os toasts na tela (qualquer `ui-toast`), independente do role. */
const toasts = (page: Page): Locator => page.locator('ui-toast [data-severity]');
const toast = (page: Page, text: string): Locator => toasts(page).filter({ hasText: text });

/** Fração restante da barra de progresso (scaleX de 1 a 0). */
async function progressOf(item: Locator): Promise<number> {
  return item.locator('[data-part="progress-bar"]').evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a);
}

test.describe('Toast demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/toast');
    await expect(page.getByRole('heading', { name: 'Toast', level: 1 })).toBeVisible();
  });

  for (const dark of [false, true]) {
    test(`severidades: role, ícone padrão e contraste AA (${dark ? 'dark' : 'light'})`, async ({ page }) => {
      await setTheme(page, dark);
      for (const type of KIT_TYPES) {
        await page.getByTestId(`kit-${type}`).click();
        const item = toast(page, `Toast ${type}`);
        await expect(item).toBeVisible();

        // Aviso e erro interrompem o leitor de tela; o resto é anunciado com educação.
        await expect(item).toHaveAttribute('role', ASSERTIVE.includes(type) ? 'alert' : 'status');
        await expect(item).toHaveAttribute('aria-live', ASSERTIVE.includes(type) ? 'assertive' : 'polite');
        // Ícone da severidade sem o chamador passar `icon`.
        await expect(item.locator('[data-part="icon"] svg')).toBeVisible();

        const colors = await item.evaluate((el) => {
          const style = getComputedStyle(el);
          const bg = style.backgroundColor;
          const detail = el.querySelector('[data-part="detail"]');
          return {
            color: style.color,
            background: bg,
            alpha: bg.startsWith('rgba') ? Number(bg.split(',')[3].replace(')', '')) : 1,
            detail: detail ? getComputedStyle(detail).color : style.color,
          };
        });
        expect(colors.alpha, `${type}: fundo opaco`).toBe(1);
        expect(ratio(parse(colors.color), parse(colors.background)), `${type}: contraste do título`).toBeGreaterThanOrEqual(4.5);
        expect(ratio(parse(colors.detail), parse(colors.background)), `${type}: contraste do detalhe`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }

  test('API do core: cada tipo mostra um toast', async ({ page }) => {
    for (const [id, text] of CORE_TYPES) {
      await page.getByTestId(id).click();
      const item = toast(page, text);
      await expect(item).toBeVisible();
      await item.getByRole('button', { name: 'Fechar' }).click();
      await expect(item).toHaveCount(0);
    }
  });

  test('API do core: aviso e erro ficam mais tempo que sucesso (lifeBySeverity)', async ({ page }) => {
    await page.getByTestId('core-success').click();
    await page.getByTestId('core-error').click();
    await expect(toasts(page)).toHaveCount(2);
    // Sucesso vence em 5s; erro em 8s.
    await expect(toast(page, 'ToastActions.success')).toHaveCount(0, { timeout: 7000 });
    await expect(toast(page, 'ToastActions.error')).toBeVisible();
  });

  test('opções: ícone próprio, não fechável, texto longo e limpar', async ({ page }) => {
    await page.getByTestId('opt-icon').click();
    await expect(toasts(page).locator('i.fa-triangle-exclamation')).toBeVisible();

    await page.getByTestId('opt-not-closable').click();
    const notClosable = toast(page, 'Toast success');
    await expect(notClosable).toBeVisible();
    await expect(notClosable.getByRole('button', { name: 'Fechar' })).toHaveCount(0);

    await page.getByTestId('opt-long').click();
    const long = toast(page, 'PV-006767');
    await expect(long).toBeVisible();
    await long.getByRole('button', { name: 'Fechar' }).click();
    await expect(long).toHaveCount(0);

    await page.getByTestId('clear-all').click();
    await expect(toasts(page)).toHaveCount(0);
  });

  test('as 7 posições mostram o toast', async ({ page }) => {
    for (const position of ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right', 'center']) {
      await page.getByTestId(`pos-${position}`).click();
      await expect(toast(page, `Posição ${position}`)).toBeVisible();
    }
  });

  test('barra de progresso visível por padrão e encolhendo com o tempo', async ({ page }) => {
    await page.getByTestId('progress-on').click();
    const item = toast(page, 'Com barra');
    await expect(item).toBeVisible();

    const track = item.locator('[data-part="progress"]');
    await expect(track).toHaveCSS('opacity', '1');
    await expect(track).toHaveAttribute('aria-hidden', 'true');

    const first = await progressOf(item);
    await page.waitForTimeout(800);
    const second = await progressOf(item);
    expect(first).toBeLessThanOrEqual(1);
    expect(second).toBeLessThan(first - 0.1);
    expect(second).toBeGreaterThan(0.4);
  });

  test('showProgress=false esconde a barra mas o toast fecha no tempo de vida', async ({ page }) => {
    await page.getByTestId('progress-off').click();
    const item = toast(page, 'Sem barra');
    await expect(item).toBeVisible();
    await expect(item.locator('[data-part="progress"]')).toHaveCSS('opacity', '0');
    await expect(item).toHaveCount(0, { timeout: 7000 });
  });

  test('mouse em cima pausa barra e fechamento; ao sair continua de onde parou', async ({ page }) => {
    await page.getByTestId('progress-short').click();
    const item = toast(page, 'Vida curta');
    await expect(item).toBeVisible();

    await item.hover();
    await page.waitForTimeout(100);
    const atHover = await progressOf(item);
    // Bem além do `life` (1,5s): continua na tela e a barra não andou.
    await page.waitForTimeout(2500);
    await expect(item).toBeVisible();
    expect(await progressOf(item)).toBeCloseTo(atHover, 2);
    expect(atHover).toBeGreaterThan(0.2);

    await page.mouse.move(2, 2);
    await page.waitForTimeout(200);
    expect(await progressOf(item)).toBeLessThan(atHover);
    await expect(item).toHaveCount(0, { timeout: 3000 });
  });

  test('pauseOnHover=false: o mouse não segura o toast', async ({ page }) => {
    await page.getByTestId('progress-no-pause').click();
    const item = toast(page, 'Sem pausa');
    await expect(item).toBeVisible();
    await item.hover();
    await expect(item).toHaveCount(0, { timeout: 4000 });
  });

  test('mouse em um toast segura a pilha inteira', async ({ page }) => {
    await page.getByTestId('feat-stack').click();
    await expect(toasts(page)).toHaveCount(4);
    await toast(page, 'Salvo').hover();
    // Sucesso e informação venceriam em 3s.
    await page.waitForTimeout(3800);
    await expect(toasts(page)).toHaveCount(4);

    await page.mouse.move(2, 2);
    await expect(toast(page, 'Salvo')).toHaveCount(0, { timeout: 5000 });
  });

  test('sticky não tem barra e não fecha sozinho; Esc com foco fecha', async ({ page }) => {
    await page.getByTestId('progress-sticky').click();
    const item = toast(page, 'Sticky');
    await expect(item).toBeVisible();
    await expect(item.locator('[data-part="progress"]')).toHaveCount(0);
    await page.waitForTimeout(3500);
    await expect(item).toBeVisible();

    await item.getByRole('button', { name: 'Fechar' }).focus();
    await page.keyboard.press('Escape');
    await expect(item).toHaveCount(0);
  });

  test('ação: o botão chama o callback e fecha o toast', async ({ page }) => {
    await page.getByTestId('feat-action').click();
    const item = toast(page, 'Item arquivado');
    await item.getByRole('button', { name: 'Desfazer' }).click();
    await expect(page.getByTestId('feat-undo-count')).toHaveText('1');
    await expect(item).toHaveCount(0);
  });

  test('carregamento vira sucesso no mesmo toast', async ({ page }) => {
    await page.getByTestId('feat-loading').click();
    const loading = toast(page, 'Gerando Excel...');
    await expect(loading).toHaveAttribute('data-loading', 'true');
    await expect(loading).toHaveAttribute('role', 'status');
    await expect(loading.locator('[data-part="progress"]')).toHaveCount(0);
    await expect(toasts(page)).toHaveCount(1);

    const done = toast(page, 'Excel gerado com sucesso.');
    await expect(done).toBeVisible();
    await expect(done).toHaveAttribute('data-severity', 'success');
    await expect(done.locator('[data-part="progress"]')).toHaveCount(1);
    await expect(toasts(page)).toHaveCount(1);
  });

  test('carregamento vira erro com role=alert', async ({ page }) => {
    await page.getByTestId('feat-loading-error').click();
    const failed = toast(page, 'Falha ao gerar o Excel');
    await expect(failed).toBeVisible();
    await expect(failed).toHaveAttribute('role', 'alert');
  });

  test('mensagem repetida vira contador em vez de empilhar', async ({ page }) => {
    const button = page.getByTestId('feat-repeat');
    await button.click();
    await button.click();
    await button.click();
    const item = toast(page, 'Conexão instável');
    await expect(item).toHaveCount(1);
    await expect(item.locator('[data-part="count"]')).toHaveText('×3');
  });

  test('limite da pilha: no máximo 5 visíveis, as demais entram depois', async ({ page }) => {
    await page.getByTestId('feat-flood').click();
    await expect(toasts(page)).toHaveCount(5);
    await expect(toast(page, 'Mensagem 8 de 8')).toHaveCount(0);
    await expect(toast(page, 'Mensagem 8 de 8')).toBeVisible({ timeout: 8000 });
    expect(await toasts(page).count()).toBeLessThanOrEqual(5);
  });

  test('prefers-reduced-motion: o toast aparece, a barra anda e ele fecha', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByTestId('progress-short').click();
    const item = toast(page, 'Vida curta');
    await expect(item).toBeVisible();
    await page.waitForTimeout(500);
    expect(await progressOf(item)).toBeLessThan(0.9);
    await expect(item).toHaveCount(0, { timeout: 3000 });
  });
});
