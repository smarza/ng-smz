import { Locator, Page, expect, test } from '@playwright/test';
import { END_USER_THEME_KEY, expectAppStyles, openEditorHost, readAppStyles } from '../helpers/theme-editor';

/**
 * End-user theme of `@ngx-smz/core` (ng-smz#100): the appearance panel of the demos (`/appearance`), with the tokens
 * the app released in `enableEndUserTheme()`. Preferences go through the store (`localStorage` in the demos).
 */

const panel = (page: Page): Locator => page.locator('smz-end-user-theme-panel');
const part = (page: Page, name: string): Locator => panel(page).locator(`[data-smz-part="${name}"]`);
const swatch = (page: Page, label: string): Locator => panel(page).getByRole('button', { name: label, exact: true });
const stored = (page: Page): Promise<string | null> => page.evaluate((key) => window.localStorage.getItem(key), END_USER_THEME_KEY);

/** `{violet.600}` of the kit palette. */
const VIOLET = [124, 58, 237];

test.describe('tema do usuário final', () => {
  test.beforeEach(async ({ page }) => {
    await openEditorHost(page);
    await expect(part(page, 'restore')).toBeVisible();
  });

  test('mostra só o que o app liberou', async ({ page }) => {
    await expect(part(page, 'swatches')).toHaveCount(1);
    await expect(part(page, 'token-input')).toHaveCount(1);
    await expect(panel(page).getByRole('heading', { name: 'Densidade' })).toBeVisible();
    await expect(part(page, 'scale')).toBeVisible();
    // `mode` was not released by the demos.
    await expect(panel(page).getByRole('heading', { name: 'Modo' })).toHaveCount(0);
    await expect(part(page, 'restore')).toBeDisabled();
    expect(await stored(page)).toBeNull();
  });

  test('token liberado muda a página e persiste pelo store depois de recarregar', async ({ page }) => {
    const before = await readAppStyles(page);

    await swatch(page, 'Violeta').click();
    await part(page, 'token-input').fill('0.75rem');
    await part(page, 'token-input').press('Enter');

    const expected = { ...before, buttonBackground: VIOLET, buttonRadius: '12px', inputRadius: '12px' };
    await expectAppStyles(page, expected);
    await expect(swatch(page, 'Violeta')).toHaveAttribute('aria-pressed', 'true');
    await expect(part(page, 'store-failed')).toHaveCount(0);
    await expect.poll(async () => JSON.parse((await stored(page)) ?? '{}') as { overrides?: Record<string, unknown> }).toMatchObject({
      overrides: { 'color.primary.default': { light: '{violet.600}' }, 'radius.control': { light: '0.75rem' } },
    });

    await page.reload();
    await expect(page.getByTestId('demo-appearance-button')).toBeVisible();
    await expectAppStyles(page, expected);
    await expect(swatch(page, 'Violeta')).toHaveAttribute('aria-pressed', 'true');
    await expect(part(page, 'token-input')).toHaveValue('0.75rem');
    await expect(part(page, 'restore')).toBeEnabled();
  });

  test('valor inválido é recusado e nada muda', async ({ page }) => {
    const before = await readAppStyles(page);

    await part(page, 'token-input').fill('{nao.existe}');
    await part(page, 'token-input').press('Enter');

    await expect(part(page, 'rejected')).toBeVisible();
    await expectAppStyles(page, before);
    expect(await stored(page)).toBeNull();
  });

  test('cor abaixo de AA pede confirmação antes de valer', async ({ page }) => {
    const before = await readAppStyles(page);

    // White text over yellow: below 4.5:1.
    await swatch(page, 'Amarelo').click();
    const warning = part(page, 'contrast');
    await expect(warning).toBeVisible();
    await expect(warning).toHaveAttribute('data-state', 'confirm');
    await expect(warning).toContainText('WCAG AA');
    // Nothing is applied or stored while the question is open.
    await expectAppStyles(page, before);
    expect(await stored(page)).toBeNull();

    await warning.getByRole('button', { name: 'Cancelar' }).click();
    await expect(warning).toHaveCount(0);
    await expectAppStyles(page, before);
    expect(await stored(page)).toBeNull();

    // The suggested tone passes: it is applied in place of the colour picked.
    await swatch(page, 'Amarelo').click();
    await part(page, 'contrast-fix').click();
    await expect(part(page, 'contrast')).toHaveCount(0);
    await expect.poll(async () => (await readAppStyles(page)).buttonBackground).not.toEqual(before.buttonBackground);
    await expect.poll(() => stored(page)).not.toBeNull();
    const fixed = await readAppStyles(page);

    // "Usar mesmo assim" applies the colour picked.
    await swatch(page, 'Amarelo').click();
    await part(page, 'contrast-confirm').click();
    await expect(part(page, 'contrast')).toHaveCount(0);
    await expect.poll(async () => (await readAppStyles(page)).buttonBackground).not.toEqual(fixed.buttonBackground);
    await expect(swatch(page, 'Amarelo')).toHaveAttribute('aria-pressed', 'true');
  });

  test('restaurar padrão volta ao tema do app e limpa o store', async ({ page }) => {
    const before = await readAppStyles(page);

    await swatch(page, 'Violeta').click();
    await panel(page).getByText('Compacta', { exact: true }).click();
    await expect.poll(async () => (await readAppStyles(page)).density).toBe('compact');
    await expect.poll(() => stored(page)).not.toBeNull();

    await part(page, 'restore').click();
    await expectAppStyles(page, before);
    await expect.poll(() => stored(page)).toBeNull();
    await expect(part(page, 'restore')).toBeDisabled();

    await page.reload();
    await expect(page.getByTestId('demo-appearance-button')).toBeVisible();
    await expectAppStyles(page, before);
  });
});
