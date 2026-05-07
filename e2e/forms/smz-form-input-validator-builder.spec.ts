import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  getDemoFormsUseCaseTestId,
  navigateToFormsUseCase,
} from '../helpers/demos-forms-navigation';

const useCaseId = 'validator-utilities';

function validationErrorsBelowField(section: Locator, inputId: string): Locator {
  return section.locator(`#${inputId}`).locator('..').locator('.error-message');
}

function getSection(page: Page): Locator {
  return page.getByTestId(getDemoFormsUseCaseTestId(useCaseId));
}

test.describe('SmzFormInputValidatorBuilder', () => {
  test('demo section renders for validator utilities use case', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    await expect(section.getByRole('heading', { name: 'Validators: if / endIf (build-time)' })).toBeVisible();
  });

  test('validators().input without required stays optional (empty after blur has no error)', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    const notes = section.locator('#demoOptionalNotes');

    await notes.click();
    await notes.fill('');
    await notes.blur();

    await expect(validationErrorsBelowField(section, 'demoOptionalNotes')).toHaveCount(0);
  });

  test('if(true).required().endIf — product code is required and length 2–12 applies', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    const code = section.locator('#demoProductCode');

    await code.click();
    await code.fill('');
    await code.blur();
    await expect(validationErrorsBelowField(section, 'demoProductCode').first()).toBeVisible();

    await code.fill('A');
    await code.blur();
    await expect(validationErrorsBelowField(section, 'demoProductCode').first()).toBeVisible();

    await code.fill('AB');
    await code.blur();
    await expect(validationErrorsBelowField(section, 'demoProductCode')).toHaveCount(0);

    await code.fill('ABCDEFGHIJKLM');
    await code.blur();
    await expect(validationErrorsBelowField(section, 'demoProductCode').first()).toBeVisible();
  });

  test('if(true).length().endIf — nickname enforces min length when rule is active at build time', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    const nick = section.locator('#demoNickname');

    await nick.click();
    await nick.fill('ab');
    await nick.blur();
    await expect(validationErrorsBelowField(section, 'demoNickname').first()).toBeVisible();

    await nick.fill('abc');
    await nick.blur();
    await expect(validationErrorsBelowField(section, 'demoNickname')).toHaveCount(0);
  });

  test('if(true).email().endIf — invalid email shows error; empty is allowed', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    const email = section.locator('#demoWorkEmail');

    await email.click();
    await email.fill('');
    await email.blur();
    await expect(validationErrorsBelowField(section, 'demoWorkEmail')).toHaveCount(0);

    await email.fill('not-valid');
    await email.blur();
    await expect(validationErrorsBelowField(section, 'demoWorkEmail').first()).toBeVisible();

    await email.fill('user@example.com');
    await email.blur();
    await expect(validationErrorsBelowField(section, 'demoWorkEmail')).toHaveCount(0);
  });

  test('withHelp after validators — label help icons are present for each field', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    await expect(section.locator('smz-label i.ml-2')).toHaveCount(4);
  });
});
