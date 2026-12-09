import { expect, test, type Locator, type Page } from '@playwright/test';

/** Campo "Input number (moeda)" da pagina /ui-kit (valor inicial 1234,5 em BRL). */
const field = (page: Page): Locator => page.locator('label', { hasText: 'Input number (moeda)' }).locator('input');

const selection = (input: Locator): Promise<{ start: number | null; end: number | null; length: number }> =>
  input.evaluate((el: HTMLInputElement) => ({ start: el.selectionStart, end: el.selectionEnd, length: el.value.length }));

test.describe('ui-input-number (foco)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit');
    await expect(field(page)).toBeVisible();
  });

  test('foco por codigo seleciona todo o texto editavel', async ({ page }) => {
    const input = field(page);
    await input.evaluate((el: HTMLInputElement) => el.focus());

    await expect(input).toHaveValue('1234,5');
    await expect.poll(() => selection(input)).toEqual({ start: 0, end: 6, length: 6 });
  });

  test('texto editavel e selecao ja valem no mesmo ciclo do foco, antes de qualquer renderizacao', async ({ page }) => {
    const state = await field(page).evaluate((el: HTMLInputElement) => {
      el.focus();
      return { value: el.value, start: el.selectionStart, end: el.selectionEnd };
    });

    expect(state).toEqual({ value: '1234,5', start: 0, end: 6 });
  });

  test('o que se digita substitui o valor selecionado', async ({ page }) => {
    const input = field(page);
    await input.evaluate((el: HTMLInputElement) => el.focus());
    await page.keyboard.type('100,55');

    await expect(input).toHaveValue('100,55');
    await input.evaluate((el: HTMLInputElement) => el.blur());
    await expect(input).toHaveValue(/100,55/);
  });

  test('foco por Tab tambem seleciona todo o texto', async ({ page }) => {
    const input = field(page);
    await input.evaluate((el: HTMLInputElement) => el.focus());
    await input.evaluate((el: HTMLInputElement) => el.blur());
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');

    await expect(input).toBeFocused();
    await expect.poll(async () => (await selection(input)).start).toBe(0);
    await expect.poll(async () => { const s = await selection(input); return s.end === s.length && s.length > 0; }).toBe(true);
  });
});
