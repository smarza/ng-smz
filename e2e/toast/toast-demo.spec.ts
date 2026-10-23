import { expect, Page, test } from '@playwright/test';

const KIT_TYPES = ['success', 'info', 'warn', 'error', 'secondary', 'contrast'];
const CORE_TYPES = ['core-success', 'core-info', 'core-warning', 'core-error', 'core-custom', 'core-service'];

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

test.describe('Toast demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/toast');
    await expect(page.getByRole('heading', { name: 'Toast', level: 1 })).toBeVisible();
  });

  for (const dark of [false, true]) {
    test(`ui-toast severities are visible, role=alert and AA contrast (${dark ? 'dark' : 'light'})`, async ({ page }) => {
      await setTheme(page, dark);
      for (const type of KIT_TYPES) {
        await page.getByTestId(`kit-${type}`).click();
        const toast = page.getByRole('alert').filter({ hasText: `Toast ${type}` });
        await expect(toast).toBeVisible();

        const { color, background, alpha } = await toast.evaluate((el) => {
          const style = getComputedStyle(el);
          const bg = style.backgroundColor;
          return { color: style.color, background: bg, alpha: bg.startsWith('rgba') ? Number(bg.split(',')[3].replace(')', '')) : 1 };
        });
        expect(alpha, `${type}: fundo opaco`).toBe(1);
        expect(ratio(parse(color), parse(background)), `${type}: contraste do texto`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }

  test('core API types render an alert', async ({ page }) => {
    for (const id of CORE_TYPES) {
      const before = await page.getByRole('alert').count();
      await page.getByTestId(id).click();
      await expect(page.getByRole('alert')).toHaveCount(before + 1);
    }
  });

  test('options: sticky, not closable, icon and long text', async ({ page }) => {
    await page.getByTestId('opt-icon').click();
    await expect(page.getByRole('alert').locator('i.fa-triangle-exclamation')).toBeVisible();

    await page.getByTestId('opt-not-closable').click();
    const notClosable = page.getByRole('alert').filter({ hasText: 'Toast success' });
    await expect(notClosable).toBeVisible();
    await expect(notClosable.getByRole('button', { name: 'Fechar' })).toHaveCount(0);

    await page.getByTestId('opt-long').click();
    const long = page.getByRole('alert').filter({ hasText: 'PV-006767' });
    await expect(long).toBeVisible();
    await long.getByRole('button', { name: 'Fechar' }).click();
    await expect(long).toHaveCount(0);

    await page.getByTestId('clear-all').click();
    await expect(page.getByRole('alert')).toHaveCount(0);
  });

  test('all 7 positions show an alert', async ({ page }) => {
    for (const position of ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right', 'center']) {
      await page.getByTestId(`pos-${position}`).click();
      await expect(page.getByRole('alert').filter({ hasText: `Posição ${position}` })).toBeVisible();
    }
  });
});
