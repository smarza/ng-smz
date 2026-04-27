import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

/** Kept in sync with `HARNESS_FORM_CONDITIONAL_TOOLTIP_BUILDER_SCENARIO_IDS` in the e2e-builder-harness scenarios module. */
const harnessFormConditionalTooltipBuilderScenarioIds = [
  'smz-form-conditional-tooltip-builder-default',
  'smz-form-conditional-tooltip-builder-with-style-class',
  'smz-form-conditional-tooltip-builder-positions',
  'smz-form-conditional-tooltip-builder-input-getter-chain',
] as const;

const conditionalTooltipContractIds = [
  'conditional-tooltip-warning-signal-defaults',
  'conditional-tooltip-resolve-message',
  'conditional-tooltip-with-style-class',
  'conditional-tooltip-with-position-bottom',
  'conditional-tooltip-with-position-left',
  'conditional-tooltip-with-position-right',
  'conditional-tooltip-input-getter-adds-second-control',
] as const;

test.describe('SmzFormConditionalTooltipBuilder', () => {
  test('static contracts (resolveMessage, withStyleClass, withPosition, input getter)', async ({ page }) => {
    await page.goto('/harness/form-conditional-tooltip-builder-contracts');
    await expect(page.getByTestId('harness-form-conditional-tooltip-builder-contracts-root')).toBeVisible();

    for (const id of conditionalTooltipContractIds) {
      const row = page.getByTestId(`harness-form-conditional-tooltip-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  for (const id of harnessFormConditionalTooltipBuilderScenarioIds) {
    test(`harness form renders: ${id}`, async ({ page }) => {
      await navigateToHarnessFormCase(page, id);
      await expect(page.getByTestId(getHarnessFormsTestId(id))).toBeVisible();
    });
  }

  test('withConditionalTooltip — default warning icon after resolveMessage returns text', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-conditional-tooltip-builder-default');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-conditional-tooltip-builder-default'));
    const field = page.locator('#condDef');
    await field.fill('yes');
    await field.blur();
    const icon = root.locator('smz-label').filter({ hasText: 'Conditional tooltip default field' }).locator('i.ml-2');
    await expect.poll(async () => icon.count(), { timeout: 8000 }).toBe(1);
    await expect(icon.first()).toBeAttached();
    await expect(icon.first()).toHaveClass(/fa-exclamation-triangle/u);
  });

  test('withStyleClass — probe class on warning icon after message resolves', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-conditional-tooltip-builder-with-style-class');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-conditional-tooltip-builder-with-style-class'));
    await page.locator('#condStyled').fill('show');
    await page.locator('#condStyled').blur();
    const icon = root.locator('i.harness-probe-conditional-tooltip-builder-style').first();
    await expect.poll(async () => icon.count(), { timeout: 8000 }).toBe(1);
    await expect(icon).toBeAttached();
  });

  test('withPosition — four warnings mount after typing go (positions in static contracts)', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-conditional-tooltip-builder-positions');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-conditional-tooltip-builder-positions'));

    for (const id of ['cwpTop', 'cwpBottom', 'cwpLeft', 'cwpRight'] as const) {
      const field = page.locator(`#${id}`);
      await field.fill('go');
      await field.blur();
    }

    await expect(root.locator('i.harness-cwarn-pos-top')).toHaveCount(1);
    await expect(root.locator('i.harness-cwarn-pos-bottom')).toHaveCount(1);
    await expect(root.locator('i.harness-cwarn-pos-left')).toHaveCount(1);
    await expect(root.locator('i.harness-cwarn-pos-right')).toHaveCount(1);
  });

  test('input getter — second text after withConditionalTooltip chain', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-conditional-tooltip-builder-input-getter-chain');
    await expect(page.getByText('Conditional chain A', { exact: true })).toBeVisible();
    await expect(page.getByText('Conditional chain B', { exact: true })).toBeVisible();
    await expect(page.locator('#cwtB')).toBeVisible();
  });
});
