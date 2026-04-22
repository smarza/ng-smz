/**
 * MVP forms E2E against the e2e-builder-harness app (builder-based configs, not the demos catalog).
 * Mirrors e2e/forms/mvp-forms.spec.ts; form state is built with SmzFormBuilder in the harness.
 */

import { expect, test, type Locator, type Page } from '@playwright/test';

import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

function getSmzLabelHostForField(section: Locator, fieldId: string): Locator {
  return section.locator(`label[for="${fieldId}"]`).locator('xpath=ancestor::smz-label');
}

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

test.describe('MVP forms (builder harness)', () => {
  test('visibility-condition: dependent text appears when multiselect includes Option 1', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'visibility-condition');

    const section = page.getByTestId(getHarnessFormsTestId('visibility-condition'));

    await expect(section.locator('#text1')).toHaveCount(0);

    await selectPrimeMultiselectOptions(page, section, 'multiselect1', ['Option 1']);

    await expect(section.locator('#text1')).toBeVisible();
  });

  test('text: required field shows validation after touch and empty value', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'text');

    const section = page.getByTestId(getHarnessFormsTestId('text'));
    const requiredInput = section.locator('#input2');

    await requiredInput.clear();
    await requiredInput.blur();

    await expect(section.locator('.error-message').first()).toBeVisible();
  });

  test('checkbox: required checkbox shows validation when left unchecked', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'checkbox');

    const section = page.getByTestId(getHarnessFormsTestId('checkbox'));
    const requiredCheckboxInput = section.locator('#input2').locator('input[type="checkbox"]');

    await requiredCheckboxInput.focus();
    await requiredCheckboxInput.blur();

    await expect(section.locator('.error-message').first()).toBeVisible();
  });

  test('checkbox-group: required group shows validation when nothing selected', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'checkbox-group');

    const section = page.getByTestId(getHarnessFormsTestId('checkbox-group'));
    const firstCheckboxInput = section.locator('p-checkbox').first().locator('input[type="checkbox"]');

    await firstCheckboxInput.focus();
    await firstCheckboxInput.blur();

    await expect(section.locator('.error-message').first()).toBeVisible();
  });

  test('multiselect: selecting an option satisfies required multiselect', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'multiselect');

    const section = page.getByTestId(getHarnessFormsTestId('multiselect'));

    await selectPrimeMultiselectOptions(page, section, 'input1', ['Option 1']);

    await expect(section.locator('.error-message')).toHaveCount(0);
  });

  test('all-inputs: representative controls render in one grouped demo', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'all-inputs');

    const section = page.getByTestId(getHarnessFormsTestId('all-inputs'));

    await expect(section.locator('#info_input1')).toBeVisible();
    await expect(section.locator('#info_input3')).toBeVisible();
    await expect(section.getByText('Date', { exact: false }).first()).toBeVisible();
  });

  test.describe('labelHelpPopover (withHelp)', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 2000 });
      await navigateToHarnessFormCase(page, 'labelHelpPopover');
      await page.keyboard.press('Escape');

      const section = page.getByTestId(getHarnessFormsTestId('labelHelpPopover'));

      await expect(section).toBeVisible();
      await expect(section.locator('input#fieldWithHelp')).toBeVisible({ timeout: 15_000 });
    });

    test('withHelp: hovering the help icon shows the tooltip text', async ({ page }) => {
      const section = page.getByTestId(getHarnessFormsTestId('labelHelpPopover'));
      const labelHost = getSmzLabelHostForField(section, 'fieldWithHelp');

      await labelHost
        .locator('i.fa-solid.fa-circle-question')
        .first()
        .hover({ force: true });

      await expect(page.getByRole('tooltip')).toContainText(
        'Default question icon and blue hint class; position top.',
      );
    });
  });

  test.describe('labelHelpCustomTooltip', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 2000 });
      await navigateToHarnessFormCase(page, 'labelHelpCustomTooltip');
      await page.keyboard.press('Escape');

      const section = page.getByTestId(getHarnessFormsTestId('labelHelpCustomTooltip'));

      await expect(section).toBeVisible();
      await expect(section.locator('input#fieldCustomTooltip')).toBeVisible({ timeout: 15_000 });
    });

    test('withCustomTooltip: hovering the custom icon shows the tooltip text', async ({ page }) => {
      const section = page.getByTestId(getHarnessFormsTestId('labelHelpCustomTooltip'));
      const labelHost = getSmzLabelHostForField(section, 'fieldCustomTooltip');

      await labelHost.locator('i.fa-circle-info').hover({ force: true });

      await expect(page.getByRole('tooltip')).toContainText('Full control over icon CSS classes.');
    });
  });

  test.describe('labelHelpPopoverDialog', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 2000 });
      await navigateToHarnessFormCase(page, 'labelHelpPopoverDialog');
      await page.keyboard.press('Escape');

      const section = page.getByTestId(getHarnessFormsTestId('labelHelpPopoverDialog'));

      await expect(section).toBeVisible();
      await expect(section.locator('input#fieldPopover')).toBeVisible({ timeout: 15_000 });
    });

    test('withPopover: clicking the popover button shows HTML content in a dialog', async ({ page }) => {
      const section = page.getByTestId(getHarnessFormsTestId('labelHelpPopoverDialog'));
      const labelHost = getSmzLabelHostForField(section, 'fieldPopover');

      await labelHost.getByRole('button').click({ force: true });

      const dialog = page.getByRole('dialog');

      await expect(dialog).toBeVisible();
      await expect(dialog).toContainText('Popover accepts');
      await expect(dialog.locator('strong')).toHaveText('HTML');
    });
  });

  test.describe('labelHelpConditional', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 2000 });
      await navigateToHarnessFormCase(page, 'labelHelpConditional');
      await page.keyboard.press('Escape');

      const section = page.getByTestId(getHarnessFormsTestId('labelHelpConditional'));

      await expect(section).toBeVisible();
      await expect(section.locator('input#fieldConditionalTooltip')).toBeVisible({ timeout: 15_000 });
    });

    test('withConditionalTooltip: icon and tooltip appear only when the condition is met', async ({
      page,
    }) => {
      const section = page.getByTestId(getHarnessFormsTestId('labelHelpConditional'));
      const labelHost = getSmzLabelHostForField(section, 'fieldConditionalTooltip');
      const conditionalInput = section.locator('#fieldConditionalTooltip');

      await expect(labelHost.locator('i.fa-exclamation-triangle')).toHaveCount(0);

      await conditionalInput.scrollIntoViewIfNeeded();
      await conditionalInput.fill('show');

      const warningIcon = labelHost.locator('i.fa-exclamation-triangle');

      await expect(warningIcon).toBeVisible();
      await warningIcon.hover({ force: true });

      await expect(page.getByRole('tooltip')).toContainText('Tooltip when the condition is met.');
    });
  });
});
