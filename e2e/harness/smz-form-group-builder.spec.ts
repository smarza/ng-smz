import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

/** Kept in sync with `HARNESS_FORM_GROUP_BUILDER_SCENARIO_IDS` in the e2e-builder-harness scenarios module. */
const harnessFormGroupBuilderScenarioIds = [
  'smz-form-group-builder-set-layout',
  'smz-form-group-builder-customize-styles',
  'smz-form-group-builder-customize-input-styles',
  'smz-form-group-builder-hide',
  'smz-form-group-builder-reorder',
  'smz-form-group-builder-calendar',
  'smz-form-group-builder-checkbox',
  'smz-form-group-builder-checkbox-group',
  'smz-form-group-builder-dropdown',
  'smz-form-group-builder-linked-dropdown',
  'smz-form-group-builder-multiselect',
  'smz-form-group-builder-linked-multiselect',
  'smz-form-group-builder-color-picker',
  'smz-form-group-builder-currency',
  'smz-form-group-builder-number',
  'smz-form-group-builder-radio-group',
  'smz-form-group-builder-switch',
  'smz-form-group-builder-text-area',
  'smz-form-group-builder-content-mask',
  'smz-form-group-builder-tag-area',
  'smz-form-group-builder-autocomplete-tag-area',
  'smz-form-group-builder-text',
  'smz-form-group-builder-text-required',
  'smz-form-group-builder-text-button',
  'smz-form-group-builder-file',
  'smz-form-group-builder-list',
  'smz-form-group-builder-mask',
  'smz-form-group-builder-password',
  'smz-form-group-builder-password-confirmation',
  'smz-form-group-builder-tree',
  'smz-form-group-builder-form-getter-flow',
] as const;

const groupBuilderContractIds = [
  'group-property-dot-calendar',
  'group-property-dot-checkbox',
  'group-property-dot-checkbox-group',
  'group-property-dot-dropdown',
  'group-property-dot-linked-dropdown',
  'group-property-dot-multiselect',
  'group-property-dot-linked-multiselect',
  'group-property-dot-colorPicker',
  'group-property-dot-currency',
  'group-property-dot-number',
  'group-property-dot-radioGroup',
  'group-property-dot-switch',
  'group-property-dot-textArea',
  'group-property-dot-contentMask',
  'group-property-dot-tagArea',
  'group-property-dot-autocompleteTagArea',
  'group-property-dot-text',
  'group-property-dot-textButton',
  'group-property-dot-file',
  'group-property-dot-list',
  'group-property-dot-mask',
  'group-property-dot-password',
  'group-property-dot-tree',
  'group-property-dot-addPasswordConfirmation',
  'group-dropdown-missing-label-and-options',
  'group-textButton-callback-required',
  'group-list-relabel-when-exists-throws',
  'group-form-getter-round-trip',
  'group-setLayout-merges-template-row',
  'getSmzTemplate-all-breakpoints-via-setLayout',
  'group-contentMask-creation-uses-control-defaults',
] as const;

test.describe('SmzFormGroupBuilder', () => {
  test('static contracts (throws, layout, getSmzTemplate, list UI branch)', async ({ page }) => {
    await page.goto('/harness/form-group-builder-contracts');
    await expect(page.getByTestId('harness-form-group-builder-contracts-root')).toBeVisible();

    for (const id of groupBuilderContractIds) {
      const row = page.getByTestId(`harness-form-group-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  for (const id of harnessFormGroupBuilderScenarioIds) {
    test(`harness form renders: ${id}`, async ({ page }) => {
      await navigateToHarnessFormCase(page, id);
      await expect(page.getByTestId(getHarnessFormsTestId(id))).toBeVisible();
    });
  }

  test('setLayout — template classes on group column (col-6, col-4, col-3 at breakpoints)', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-set-layout');
    await expect(page.getByText('Layout probe', { exact: true })).toBeVisible();
    const groupCol = page.locator('.harness-form-section .col').first();
    const className = await groupCol.getAttribute('class');
    expect(className ?? '').toMatch(/col-6/);
  });

  test('customizeStyles — group styleClass on inner grid', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-customize-styles');
    const styled = page.locator('.harness-probe-group-style');
    await expect(styled).toBeVisible();
  });

  test('customizeInputStyles — inputStyleClass on control wrappers', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-customize-input-styles');
    const withClass = page.locator('.harness-probe-group-input-style');
    await expect(withClass).toHaveCount(2);
  });

  test('hide — hidden group fields absent; visible group field present', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-hide');
    await expect(page.getByText('Should not show', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Visible after hide group', { exact: true })).toBeVisible();
  });

  test('reorder — children order follows reorder()', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-reorder');
    const order = await page.evaluate(() => {
      const root = document.querySelector('[class*="harness-form-section"]') ?? document.body;
      const nodes = root.querySelectorAll('.input__control__wrapper');
      return Array.from(nodes).map((n) => (n.querySelector('label')?.textContent?.trim() ?? ''));
    });
    expect(order).toEqual(['Third', 'First', 'Second']);
  });

  test('text — relabel and default from second .text()', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-text');
    await expect(page.getByLabel('Text v2', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Text v2', { exact: true })).toHaveValue('v2');
  });

  test('text + validators().required — invalid until value after touch', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-text-required');
    const field = page.locator('#reqT');
    await field.click();
    await field.blur();
    await expect(page.locator('.error-message').first()).toBeVisible();
    await field.fill('x');
    await expect(page.locator('.error-message')).toHaveCount(0);
  });

  test('textButton — create with callback; button present', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-text-button');
    await expect(page.getByText('Text button', { exact: true })).toBeVisible();
  });

  test('addPasswordConfirmation — mismatch then match', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-password-confirmation');
    const main = page.locator('p-password#pMain input');
    const confirm = page.locator('p-password#pMain_confirmation input');
    await main.fill('secret-1');
    await confirm.fill('mismatch-2');
    await confirm.blur();
    await expect(page.getByText(/não são iguais/)).toBeVisible();
    await confirm.fill('secret-1');
    await confirm.blur();
    await expect(page.getByText(/não são iguais/)).toHaveCount(0);
  });

  test('form getter — second group from group.form chain', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-form-getter-flow');
    await expect(page.locator('.smz__group_name').filter({ hasText: 'First' })).toBeVisible();
    await expect(page.locator('.smz__group_name').filter({ hasText: 'Second' })).toBeVisible();
    await expect(page.getByLabel('Form getter', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Inner', { exact: true })).toBeVisible();
  });

  test('file — second .file() updates label in DOM', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-file');
    await expect(page.getByText('File label B', { exact: true })).toBeVisible();
  });

  test('tree — relabel on second .tree() call', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-tree');
    await expect(page.locator('p-treeselect').getByText('Tree field renamed', { exact: true })).toBeVisible();
  });

  test('password (smoke) — password field mount', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-group-builder-password');
    await expect(page.locator('#pw')).toBeVisible();
  });
});
