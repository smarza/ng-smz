import { expect, test } from '@playwright/test';
import { getDemoFormsUseCaseTestId, navigateToFormsUseCase } from '../helpers/demos-forms-navigation';

const useCaseId = 'validator-utilities';

test.describe('smz-form-group statusChanges hasUnsavedChanges', () => {
  test('becomes true when a field is edited and false after undoChanges()', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = page.getByTestId(getDemoFormsUseCaseTestId(useCaseId));
    const status = page.getByTestId(`form-status-${useCaseId}`);

    await section.locator('#demoProductCode').fill('ABCD');
    await expect(status).toHaveText('true');

    await page.getByTestId(`form-undo-${useCaseId}`).dispatchEvent('click');
    await expect(status).toHaveText('false');
  });
});
