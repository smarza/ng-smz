import { expect, test } from '@playwright/test';
import { getDialogCustomButtonTestId, getDialogTestId, openDialogUseCase } from '../helpers/demos-dialog-navigation';

test.describe('SmzDialogBuilder dependsOnValidation com componente assincrono', () => {
  test('botao habilita sozinho quando o componente injetado fica valido depois da abertura', async ({ page }) => {
    const root = 'depends-validation-delayed';
    await openDialogUseCase(page, root);

    const button = page.getByTestId(getDialogCustomButtonTestId(root, 'create'));
    await expect(button).toBeVisible();
    await expect(page.getByTestId('delayed-valid-status')).toHaveText('Validando...');
    await expect(button).toBeDisabled();

    // Sem nenhuma interacao do usuario: o componente seta isValid=true apos 1,5 s.
    await expect(page.getByTestId('delayed-valid-status')).toHaveText('Valido');
    await expect(button).toBeEnabled({ timeout: 3000 });

    await button.click();
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });
});

test.describe('SmzDialogBuilder tabela com selecao obrigatoria', () => {
  test('confirm so executa o callback depois de marcar uma linha', async ({ page }) => {
    const root = 'table-selection-required';
    await openDialogUseCase(page, root);

    const confirm = page.getByTestId(getDialogTestId(root, 'confirm'));
    await expect(confirm).toBeVisible();

    // Sem selecao: o clique nao confirma (e o callback nao roda).
    await confirm.click();
    await expect(page.locator('body')).not.toHaveAttribute('data-dlg-confirmed', 'yes');
    await expect(page.getByTestId(getDialogTestId(root))).toBeVisible();

    // Marca uma linha: o consumidor recebe a selecao e o confirm passa a funcionar.
    await page.getByTestId(getDialogTestId(root)).locator('p-tableCheckbox .p-checkbox-box').first().click();
    await expect(page.locator('body')).toHaveAttribute('data-dlg-selection', '1');

    await confirm.click();
    await expect(page.locator('body')).toHaveAttribute('data-dlg-confirmed', 'yes');
    await expect(page.getByTestId(getDialogTestId(root))).toHaveCount(0);
  });
});
