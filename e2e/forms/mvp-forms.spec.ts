/**
 * MVP forms E2E (demos /forms).
 *
 * useCaseIds covered: visibility-condition, text, checkbox, checkbox-group, multiselect, all-inputs
 * Capabilities: visibilityFunction, required validators, multiselect, checkbox / checkbox-group, layout smoke
 */

import { expect, test, type Locator, type Page } from '@playwright/test';

import {
  getDemoFormsUseCaseTestId,
  navigateToFormsUseCase,
} from '../helpers/demos-forms-navigation';

async function selectPrimeMultiselectOptions(
  page: Page,
  section: Locator,
  fieldId: string,
  optionLabels: string[],
): Promise<void> {
  const trigger = section.locator(`#${fieldId}`);

  await trigger.click();

  const listbox = page.getByRole('listbox', { name: 'Option List' });

  await expect(listbox).toBeVisible();

  for (const label of optionLabels) {
    await listbox.getByRole('option', { name: label, exact: true }).click();
  }

  await page.keyboard.press('Escape');
}

test.describe('MVP forms (demos)', () => {
  test('visibility-condition: dependent text appears when multiselect includes Option 1', async ({ page }) => {
    await navigateToFormsUseCase(page, 'visibility-condition');

    const section = page.getByTestId(getDemoFormsUseCaseTestId('visibility-condition'));

    await expect(section.locator('#text1')).toHaveCount(0);

    await selectPrimeMultiselectOptions(page, section, 'multiselect1', ['Option 1']);

    await expect(section.locator('#text1')).toBeVisible();
  });

  test('text: required field shows validation after touch and empty value', async ({ page }) => {
    await navigateToFormsUseCase(page, 'text');

    const section = page.getByTestId(getDemoFormsUseCaseTestId('text'));
    const requiredInput = section.locator('#input2');

    await requiredInput.clear();
    await requiredInput.blur();

    await expect(section.locator('.error-message').first()).toBeVisible();
  });

  test('checkbox: required checkbox shows validation when left unchecked', async ({ page }) => {
    await navigateToFormsUseCase(page, 'checkbox');

    const section = page.getByTestId(getDemoFormsUseCaseTestId('checkbox'));
    const requiredCheckboxInput = section.locator('#input2').locator('input[type="checkbox"]');

    await requiredCheckboxInput.focus();
    await requiredCheckboxInput.blur();

    await expect(section.locator('.error-message').first()).toBeVisible();
  });

  test('checkbox-group: required group shows validation when nothing selected', async ({ page }) => {
    await navigateToFormsUseCase(page, 'checkbox-group');

    const section = page.getByTestId(getDemoFormsUseCaseTestId('checkbox-group'));
    const firstCheckboxInput = section.locator('p-checkbox').first().locator('input[type="checkbox"]');

    await firstCheckboxInput.focus();
    await firstCheckboxInput.blur();

    await expect(section.locator('.error-message').first()).toBeVisible();
  });

  test('multiselect: selecting an option satisfies required multiselect', async ({ page }) => {
    await navigateToFormsUseCase(page, 'multiselect');

    const section = page.getByTestId(getDemoFormsUseCaseTestId('multiselect'));

    await selectPrimeMultiselectOptions(page, section, 'input1', ['Option 1']);

    await expect(section.locator('.error-message')).toHaveCount(0);
  });

  test('all-inputs: representative controls render in one grouped demo', async ({ page }) => {
    await navigateToFormsUseCase(page, 'all-inputs');

    const section = page.getByTestId(getDemoFormsUseCaseTestId('all-inputs'));

    await expect(section.locator('#info_input1')).toBeVisible();
    await expect(section.locator('#info_input3')).toBeVisible();
    await expect(section.getByText('Date', { exact: false }).first()).toBeVisible();
  });
});
