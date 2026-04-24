import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

/** Kept in sync with `HARNESS_FORM_POPOVER_BUILDER_SCENARIO_IDS` in the e2e-builder-harness scenarios module. */
const harnessFormPopoverBuilderScenarioIds = [
  'smz-form-popover-builder-default',
  'smz-form-popover-builder-with-button-icon',
  'smz-form-popover-builder-with-button-style-class',
  'smz-form-popover-builder-input-getter-chain',
] as const;

const popoverContractIds = [
  'popover-from-with-popover',
  'popover-with-button-icon',
  'popover-with-button-style-class',
  'popover-input-getter-adds-second-control',
] as const;

test.describe('SmzFormPopoverBuilder', () => {
  test('static contracts (instantiation, withButtonIcon, withButtonStyleClass, input getter)', async ({ page }) => {
    await page.goto('/harness/form-popover-builder-contracts');
    await expect(page.getByTestId('harness-form-popover-builder-contracts-root')).toBeVisible();

    for (const id of popoverContractIds) {
      const row = page.getByTestId(`harness-form-popover-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  for (const id of harnessFormPopoverBuilderScenarioIds) {
    test(`harness form renders: ${id}`, async ({ page }) => {
      await navigateToHarnessFormCase(page, id);
      await expect(page.getByTestId(getHarnessFormsTestId(id))).toBeVisible();
    });
  }

  test('withPopover — default trigger uses primary button styling', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-popover-builder-default');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-popover-builder-default'));
    const triggerButton = root
      .locator('smz-label')
      .filter({ hasText: 'Popover default field' })
      .locator('p-button button')
      .first();
    await expect(triggerButton).toBeVisible();
    await expect(triggerButton).toHaveClass(/p-button-primary/u);
  });

  test('withButtonIcon — icon class includes probe token', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-popover-builder-with-button-icon');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-popover-builder-with-button-icon'));
    await expect(root.locator('.harness-probe-popover-icon-star').first()).toBeAttached();
  });

  test('withButtonStyleClass — trigger merges configured style class', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-popover-builder-with-button-style-class');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-popover-builder-with-button-style-class'));
    const trigger = root.locator('.harness-probe-popover-builder-btn').first();
    await expect(trigger).toBeAttached();
    await expect(trigger).toHaveClass(/p-button-secondary/u);
  });

  test('input getter — second text after withPopover chain', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-popover-builder-input-getter-chain');
    await expect(page.getByText('Popover chain A', { exact: true })).toBeVisible();
    await expect(page.getByText('Popover chain B', { exact: true })).toBeVisible();
    await expect(page.locator('#popChainB')).toBeVisible();
  });
});
