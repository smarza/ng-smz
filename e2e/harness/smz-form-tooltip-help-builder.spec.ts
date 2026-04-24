import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

/** Kept in sync with `HARNESS_FORM_TOOLTIP_HELP_BUILDER_SCENARIO_IDS` in the e2e-builder-harness scenarios module. */
const harnessFormTooltipHelpBuilderScenarioIds = [
  'smz-form-tooltip-help-builder-default',
  'smz-form-tooltip-help-builder-with-style-class',
  'smz-form-tooltip-help-builder-positions',
  'smz-form-tooltip-help-builder-input-getter-chain',
] as const;

const tooltipHelpContractIds = [
  'tooltip-help-default-position-top',
  'tooltip-help-default-style-blue-and-question',
  'tooltip-help-with-style-class',
  'tooltip-help-with-position-bottom',
  'tooltip-help-with-position-left',
  'tooltip-help-with-position-right',
  'tooltip-help-input-getter-adds-second-control',
] as const;

test.describe('SmzFormTooltipHelpBuilder', () => {
  test('static contracts (defaults, withStyleClass, withPosition, input getter)', async ({ page }) => {
    await page.goto('/harness/form-tooltip-help-builder-contracts');
    await expect(page.getByTestId('harness-form-tooltip-help-builder-contracts-root')).toBeVisible();

    for (const id of tooltipHelpContractIds) {
      const row = page.getByTestId(`harness-form-tooltip-help-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  for (const id of harnessFormTooltipHelpBuilderScenarioIds) {
    test(`harness form renders: ${id}`, async ({ page }) => {
      await navigateToHarnessFormCase(page, id);
      await expect(page.getByTestId(getHarnessFormsTestId(id))).toBeVisible();
    });
  }

  test('withHelp — default icon classes in the DOM', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-tooltip-help-builder-default');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-tooltip-help-builder-default'));
    const icon = root.locator('smz-label').filter({ hasText: 'Tooltip help default field' }).locator('i.ml-2').first();
    await expect(icon).toBeAttached();
    await expect(icon).toHaveClass(/fa-circle-question/u);
    await expect(icon).toHaveClass(/text-blue-500/u);
  });

  test('withStyleClass — replaces default colour class on help icon', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-tooltip-help-builder-with-style-class');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-tooltip-help-builder-with-style-class'));
    const icon = root.locator('smz-label').filter({ hasText: 'Tooltip help styled field' }).locator('i.ml-2').first();
    await expect(icon).toBeAttached();
    await expect(icon).toHaveClass(/harness-probe-tooltip-help-style/u);
    await expect(icon).toHaveClass(/fa-circle-question/u);
  });

  test('withPosition — four labelled help icons mount (positions asserted in static contracts)', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-tooltip-help-builder-positions');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-tooltip-help-builder-positions'));
    const icons = root.locator('smz-label i.ml-2.fa-circle-question');
    await expect(icons).toHaveCount(4);
  });

  test('input getter — continues chain with second text after withHelp', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-tooltip-help-builder-input-getter-chain');
    await expect(page.getByText('After help chain A', { exact: true })).toBeVisible();
    await expect(page.getByText('After help chain B', { exact: true })).toBeVisible();
    await expect(page.locator('#thChainB')).toBeVisible();
  });
});
