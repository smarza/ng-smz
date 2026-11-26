import { expect, test } from '@playwright/test';
import { getDemoFormsUseCaseTestId, navigateToFormsUseCase } from '../helpers/demos-forms-navigation';

const useCaseId = 'linked-dropdown-custom-behavior';

/**
 * ng-smz#86: com `runCustomFunctionsOnLoad: false`, o `customBehavior` ainda roda uma vez quando o linked dropdown
 * sem valor padrão recebe as opções do pai (como na 17), sem depender de uma edição do usuário.
 */
test.describe('smz-form-group: customBehavior depois da carga do linked dropdown', () => {
  test('preenche o linked dropdown vazio sem interação do usuário', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = page.getByTestId(getDemoFormsUseCaseTestId(useCaseId));
    const comboboxes = section.locator('[role=combobox]');

    await expect(comboboxes.nth(0)).toContainText('Plant B');
    await expect(comboboxes.nth(1)).toContainText('2026');
  });

  test('trocar o pai limpa o linked dropdown e o customBehavior aplica a primeira opção nova', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = page.getByTestId(getDemoFormsUseCaseTestId(useCaseId));
    const comboboxes = section.locator('[role=combobox]');
    await expect(comboboxes.nth(1)).toContainText('2026');

    await comboboxes.nth(0).click();
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Plant A' }).click();

    await expect(comboboxes.nth(1)).toContainText('2024');
  });
});
