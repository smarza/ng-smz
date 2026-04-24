import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

/** Kept in sync with `HARNESS_FORM_CUSTOM_TOOLTIP_BUILDER_SCENARIO_IDS` in the e2e-builder-harness scenarios module. */
const harnessFormCustomTooltipBuilderScenarioIds = [
  'smz-form-custom-tooltip-builder-default',
  'smz-form-custom-tooltip-builder-with-style-class',
  'smz-form-custom-tooltip-builder-positions',
  'smz-form-custom-tooltip-builder-input-getter-chain',
] as const;

const customTooltipContractIds = [
  'custom-tooltip-from-with-custom-tooltip',
  'custom-tooltip-with-style-class',
  'custom-tooltip-with-position-bottom',
  'custom-tooltip-with-position-left',
  'custom-tooltip-with-position-right',
  'custom-tooltip-input-getter-adds-second-control',
] as const;

test.describe('SmzFormCustomTooltipBuilder', () => {
  test('static contracts (instantiation, withStyleClass, withPosition, input getter)', async ({ page }) => {
    await page.goto('/harness/form-custom-tooltip-builder-contracts');
    await expect(page.getByTestId('harness-form-custom-tooltip-builder-contracts-root')).toBeVisible();

    for (const id of customTooltipContractIds) {
      const row = page.getByTestId(`harness-form-custom-tooltip-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  for (const id of harnessFormCustomTooltipBuilderScenarioIds) {
    test(`harness form renders: ${id}`, async ({ page }) => {
      await navigateToHarnessFormCase(page, id);
      await expect(page.getByTestId(getHarnessFormsTestId(id))).toBeVisible();
    });
  }

  test('withCustomTooltip — help icon mounts with default empty style class', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-custom-tooltip-builder-default');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-custom-tooltip-builder-default'));
    const icon = root.locator('smz-label').filter({ hasText: 'Custom tooltip default field' }).locator('i.ml-2').first();
    await expect(icon).toBeAttached();
  });

  test('withStyleClass — icon receives probe class', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-custom-tooltip-builder-with-style-class');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-custom-tooltip-builder-with-style-class'));
    const icon = root.locator('i.harness-probe-custom-tooltip-builder-style').first();
    await expect(icon).toBeAttached();
    await expect(icon).toHaveClass(/harness-probe-custom-tooltip-builder-style/u);
  });

  test('withPosition — four custom-tooltip icons mount (positions in static contracts)', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-custom-tooltip-builder-positions');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-custom-tooltip-builder-positions'));
    await expect(root.locator('i.harness-ct-pos-top')).toHaveCount(1);
    await expect(root.locator('i.harness-ct-pos-bottom')).toHaveCount(1);
    await expect(root.locator('i.harness-ct-pos-left')).toHaveCount(1);
    await expect(root.locator('i.harness-ct-pos-right')).toHaveCount(1);
  });

  test('input getter — second text after withCustomTooltip chain', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-custom-tooltip-builder-input-getter-chain');
    await expect(page.getByText('Custom tooltip chain A', { exact: true })).toBeVisible();
    await expect(page.getByText('Custom tooltip chain B', { exact: true })).toBeVisible();
    await expect(page.locator('#ctChainB')).toBeVisible();
  });
});
