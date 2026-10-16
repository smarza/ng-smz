import { expect, test, type Locator, type Page } from '@playwright/test';

/** O elemento no centro do botao e o proprio botao (nada por cima, como o backdrop do drawer). */
async function isTopmostAtCenter(page: Page, locator: Locator): Promise<boolean> {
  const box = await locator.boundingBox();
  if (!box) return false;
  return locator.evaluate((element, point) => {
    const hit = document.elementFromPoint(point.x, point.y);
    return hit !== null && (element === hit || element.contains(hit));
  }, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
}

/** Deixa a animacao de entrada do dialog terminar (o listener de ESC e ligado no inicio dela). */
async function settle(page: Page): Promise<void> {
  await page.waitForTimeout(300);
}

test.describe('SmzDialogsService sobre ui-drawer modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await page.getByTestId('drawer-modal-open').click();
    await expect(page.getByTestId('drawer-open-form')).toBeVisible();
  });

  test('dialog com form: botao CONFIRMAR clicavel (nada intercepta o clique)', async ({ page }) => {
    await page.getByTestId('drawer-open-form').click();
    const confirm = page.getByTestId('over-drawer-form-confirm');
    await expect(confirm).toBeVisible();
    await settle(page);
    expect(await isTopmostAtCenter(page, confirm)).toBe(true);
    await confirm.click({ trial: true }); // actionability: falha se algo interceptar
  });

  test('dialog com message e com component ficam acima do backdrop', async ({ page }) => {
    await page.getByTestId('drawer-open-message').click();
    const dialog = page.getByTestId('over-drawer-message');
    await expect(dialog).toBeVisible();
    await settle(page);
    expect(await isTopmostAtCenter(page, dialog)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('over-drawer-message')).toHaveCount(0);
    await expect(page.getByTestId('drawer-open-form')).toBeVisible(); // drawer segue aberto

    await page.getByTestId('drawer-open-component').click();
    const ok = page.getByTestId('over-drawer-component-custom-ok');
    await expect(ok).toBeVisible();
    await settle(page); // medir so depois da animacao de entrada (o centro do botao se move durante ela)
    expect(await isTopmostAtCenter(page, ok)).toBe(true);
    await ok.click();
    await expect(page.getByTestId('over-drawer-component')).toHaveCount(0);
    await expect(page.getByTestId('drawer-open-form')).toBeVisible();
  });

  test('ESC fecha so o dialog; segundo ESC fecha o drawer', async ({ page }) => {
    await page.getByTestId('drawer-open-message').click();
    await expect(page.getByTestId('over-drawer-message')).toBeVisible();
    await settle(page);

    await page.keyboard.press('Escape');
    await expect(page.getByTestId('over-drawer-message')).toHaveCount(0);
    await expect(page.getByTestId('drawer-open-form')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByTestId('drawer-open-form')).toHaveCount(0);
  });
});

test.describe('regressoes', () => {
  test('dialog do core sem drawer continua clicavel e fecha com ESC', async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await page.getByTestId('drawer-free-open').click();
    await page.getByTestId('drawer-free-open-message').click();

    const dialog = page.getByTestId('over-drawer-message');
    await expect(dialog).toBeVisible();
    expect(await isTopmostAtCenter(page, dialog)).toBe(true);
    await settle(page);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  });
});
