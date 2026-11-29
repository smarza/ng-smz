import { expect, test } from '@playwright/test';

test.describe('ui-select / ui-multi-select templates', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await expect(page.getByTestId('sel-address')).toBeVisible();
  });

  test('selectedItem customiza o valor exibido no campo e item customiza a lista', async ({ page }) => {
    const select = page.getByTestId('sel-address');
    await select.locator('[role=combobox]').click();

    const options = page.locator('.cdk-overlay-container').getByRole('option');
    await expect(options.first().locator('.sel-address-item')).toContainText('Rua Moura Brasil (Rio de Janeiro)');

    await options.first().click();
    await expect(page.getByTestId('sel-address-selected')).toHaveText('Rua Moura Brasil, ap 401, Laranjeiras - Rio de Janeiro');
    await expect(select.locator('b')).toHaveText('Laranjeiras');
  });

  test('sem template o campo mantem o optionLabel', async ({ page }) => {
    const select = page.getByTestId('sel-plain');
    await select.locator('[role=combobox]').click();
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Av. Paulista' }).click();

    await expect(select.locator('[role=combobox]')).toContainText('Av. Paulista');
    await expect(select.locator('[role=combobox]')).not.toContainText('Bela Vista');
  });

  test('multi-select: selectedItems recebe os valores selecionados', async ({ page }) => {
    const select = page.getByTestId('msel-address');
    await select.locator('[role=combobox]').click();
    const options = page.locator('.cdk-overlay-container').getByRole('option');
    await options.nth(0).click();
    await options.nth(1).click();
    await page.keyboard.press('Escape');

    await expect(page.getByTestId('msel-address-selected')).toHaveText('2 endereço(s): Laranjeiras');
  });
});
