import { expect, test, type Locator, type Page } from '@playwright/test';

const field = (page: Page, testId: string): Locator => page.getByTestId(testId).locator('input');
const model = (page: Page, testId: string): Locator => page.getByTestId(`${testId}-model`);

test.describe('ui-input-mask (mascara fixa)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await expect(field(page, 'mask-cpf')).toBeVisible();
  });

  test('CPF: digitacao sequencial no teclado preenche tudo e o modelo recebe so os digitos (unmask)', async ({ page }) => {
    await field(page, 'mask-cpf').click();
    await page.keyboard.type('52998224725', { delay: 40 });

    await expect(field(page, 'mask-cpf')).toHaveValue('529.982.247-25');
    await expect(model(page, 'mask-cpf')).toHaveText('52998224725');
  });

  test('CNPJ: digitacao sequencial', async ({ page }) => {
    await field(page, 'mask-cnpj').click();
    await page.keyboard.type('11222333000181', { delay: 40 });

    await expect(field(page, 'mask-cnpj')).toHaveValue('11.222.333/0001-81');
    await expect(model(page, 'mask-cnpj')).toHaveText('11222333000181');
  });

  test('sem unmask o modelo guarda o valor mascarado', async ({ page }) => {
    await field(page, 'mask-keep').click();
    await page.keyboard.type('52998224725');

    await expect(field(page, 'mask-keep')).toHaveValue('529.982.247-25');
    await expect(model(page, 'mask-keep')).toHaveText('529.982.247-25');
  });

  test('fill (colar valor completo) e caracteres extras sao descartados', async ({ page }) => {
    await field(page, 'mask-cpf').fill('52998224725');
    await expect(field(page, 'mask-cpf')).toHaveValue('529.982.247-25');
    await expect(model(page, 'mask-cpf')).toHaveText('52998224725');

    await field(page, 'mask-cpf').click();
    await page.keyboard.press('End');
    await page.keyboard.type('999');
    await expect(field(page, 'mask-cpf')).toHaveValue('529.982.247-25');
  });

  test('letras sao ignoradas e backspace remove o ultimo digito', async ({ page }) => {
    await field(page, 'mask-cpf').click();
    await page.keyboard.type('5a2b9', { delay: 30 });
    await expect(field(page, 'mask-cpf')).toHaveValue('529.___.___-__');

    await page.keyboard.press('Backspace');
    await expect(field(page, 'mask-cpf')).toHaveValue('52_.___.___-__');
    await expect(model(page, 'mask-cpf')).toHaveText('52');
  });

  test('backspace e delete no meio do valor mantem a mascara e o modelo coerentes', async ({ page }) => {
    await field(page, 'mask-cpf').fill('52998224725');
    await field(page, 'mask-cpf').click();
    // Cursor depois do 4o digito ("529.9|82.247-25"): Backspace remove esse 4o digito ("9").
    await field(page, 'mask-cpf').evaluate((element: HTMLInputElement) => element.setSelectionRange(5, 5));
    await page.keyboard.press('Backspace');
    await expect(field(page, 'mask-cpf')).toHaveValue('529.822.472-5_');
    await expect(model(page, 'mask-cpf')).toHaveText('5298224725');

    await field(page, 'mask-cpf').evaluate((element: HTMLInputElement) => element.setSelectionRange(0, 0));
    await page.keyboard.press('Delete');
    await expect(field(page, 'mask-cpf')).toHaveValue('298.224.725-__');
  });

  test('valor numerico no modelo (number, nao string) e exibido no campo', async ({ page }) => {
    await expect(field(page, 'mask-number')).toHaveValue('10');
    await expect(field(page, 'mask-zero')).toHaveValue('0');

    // Editar continua funcionando a partir do valor exibido.
    await field(page, 'mask-number').click();
    await page.keyboard.press('End');
    await page.keyboard.type('5');
    await expect(field(page, 'mask-number')).toHaveValue('105');
  });
});
