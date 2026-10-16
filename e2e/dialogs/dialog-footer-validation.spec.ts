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
