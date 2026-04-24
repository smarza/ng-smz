import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

/** Kept in sync with `HARNESS_FORM_INPUT_BUILDER_SCENARIO_IDS` in the e2e-builder-harness scenarios module. */
const harnessFormInputBuilderScenarioIds = [
  'smz-form-input-builder-set-layout',
  'smz-form-input-builder-customize-styles',
  'smz-form-input-builder-hide',
  'smz-form-input-builder-hide-label',
  'smz-form-input-builder-disable',
  'smz-form-input-builder-exclude-from-response',
  'smz-form-input-builder-override-response-format',
  'smz-form-input-builder-with-help',
  'smz-form-input-builder-with-custom-tooltip',
  'smz-form-input-builder-with-popover',
  'smz-form-input-builder-with-conditional-tooltip',
  'smz-form-input-builder-visibility-condition',
  'smz-form-input-builder-visibility-function',
  'smz-form-input-builder-data-dependency-some',
  'smz-form-input-builder-data-dependency-none',
  'smz-form-input-builder-validator-length',
  'smz-form-input-builder-validator-range',
  'smz-form-input-builder-validator-custom',
  'smz-form-input-builder-validator-email',
  'smz-form-input-builder-validator-required-calendar',
  'smz-form-input-builder-place-at',
  'smz-form-input-builder-group-getter-chain',
] as const;

const inputBuilderContractIds = [
  'input-placeAt-same-property',
  'input-placeAt-destiny-missing',
  'input-placeAt-already-after',
  'input-placeAt-already-before',
  'input-visibility-condition-conflicts-function',
  'input-visibility-function-conflicts-condition',
] as const;

test.describe('SmzFormInputBuilder', () => {
  test('static contracts (placeAt + visibility exclusivity)', async ({ page }) => {
    await page.goto('/harness/form-input-builder-contracts');
    await expect(page.getByTestId('harness-form-input-builder-contracts-root')).toBeVisible();

    for (const id of inputBuilderContractIds) {
      const row = page.getByTestId(`harness-form-input-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  for (const id of harnessFormInputBuilderScenarioIds) {
    test(`harness form renders: ${id}`, async ({ page }) => {
      await navigateToHarnessFormCase(page, id);
      await expect(page.getByTestId(getHarnessFormsTestId(id))).toBeVisible();
    });
  }

  test('setLayout — input column template includes col-4 at EXTRA_SMALL', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-set-layout');
    const hasCol4 = await page.locator('#layoutInput').evaluate((element) => {
      let current: HTMLElement | null = element as HTMLElement;

      for (let depth = 0; depth < 16 && current !== null; depth++) {
        if (/\bcol-4\b/u.test(current.className ?? '')) {
          return true;
        }

        current = current.parentElement;
      }

      return false;
    });
    expect(hasCol4).toBe(true);
  });

  test('customizeStyles — style class on input wrapper', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-customize-styles');
    await expect(page.locator('.harness-probe-input-style-class')).toBeVisible();
  });

  test('hide — hidden control label absent', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-hide');
    await expect(page.getByText('Hidden input label', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Visible input', { exact: true })).toBeVisible();
  });

  test('hideLabel — no label element for property', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-hide-label');
    await expect(page.locator('label[for="hideLabelField"]')).toHaveCount(0);
  });

  test('disable — text input is disabled', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-disable');
    await expect(page.locator('#disabledField')).toBeDisabled();
  });

  test('excludeFromResponse — omitted from emitted data', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-exclude-from-response');
    await expect.poll(async () => page.getByTestId('harness-form-last-data-json').innerText()).not.toBe('');

    const jsonText = await page.getByTestId('harness-form-last-data-json').textContent();
    const parsed = JSON.parse(jsonText ?? '{}') as Record<string, unknown>;
    expect('includedField' in parsed).toBe(true);
    expect('excludedField' in parsed).toBe(false);
  });

  test('overrideResponseFormat — IdOnly keeps id string in data', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-override-response-format');
    await expect.poll(async () => page.getByTestId('harness-form-last-data-json').innerText()).not.toBe('');

    const jsonText = await page.getByTestId('harness-form-last-data-json').textContent();
    const parsed = JSON.parse(jsonText ?? '{}') as { formatIdOnly?: string };
    expect(parsed.formatIdOnly).toBe('2');
  });

  test('withHelp — help icon with default question styling', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-with-help');
    const helpIcon = page.locator('smz-label').filter({ hasText: 'With help icon' }).locator('.fa-circle-question');
    await expect(helpIcon.first()).toBeVisible();
  });

  test('withCustomTooltip — custom icon class from builder', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-with-custom-tooltip');
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-input-builder-with-custom-tooltip'));
    const icon = root.locator('i.harness-probe-custom-tooltip-icon').first();
    await expect(icon).toBeAttached();
    await expect(icon).toHaveClass(/harness-probe-custom-tooltip-icon/u);
  });

  test('withPopover — popover trigger button uses configured style class', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-with-popover');
    await expect(page.locator('.harness-probe-popover-button').first()).toBeVisible();
  });

  test('withConditionalTooltip — warning icon class from builder after resolveMessage', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-with-conditional-tooltip');
    const field = page.locator('#condTipField');
    await field.fill('show');
    await field.blur();
    const root = page.getByTestId(getHarnessFormsTestId('smz-form-input-builder-with-conditional-tooltip'));
    const icon = root.locator('i.harness-probe-conditional-tooltip-icon').first();
    await expect.poll(async () => icon.count(), { timeout: 8000 }).toBe(1);
    await expect(icon).toBeAttached();
    await expect(icon).toHaveClass(/harness-probe-conditional-tooltip-icon/u);
  });

  test('setVisibilityCondition — dependent text appears when toggle matches', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-visibility-condition');
    await expect(page.getByText('Appears when toggle is on', { exact: true })).toHaveCount(0);
    await page.locator('p-checkbox#visCondToggle').click();
    await expect(page.getByText('Appears when toggle is on', { exact: true })).toBeVisible();
  });

  test('setVisibilityFunction — text tracks checkbox state', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-visibility-function');
    await expect(page.getByText('Visible when driver is checked', { exact: true })).toHaveCount(0);
    await page.locator('p-checkbox#visFnDriver').click();
    await expect(page.getByText('Visible when driver is checked', { exact: true })).toBeVisible();
  });

  test('addDataDependency — some runs when driver matches value', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-data-dependency-some');
    const target = page.locator('#depTargetSome');
    await expect(target).toBeEnabled();
    await page.locator('p-checkbox#depDriverSomeCb').click();
    await expect.poll(async () => target.isDisabled(), { timeout: 8000 }).toBe(true);
  });

  test('addDataDependency — none runs when driver value is not in match list', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-data-dependency-none');
    const target = page.locator('#depTargetNone');
    await expect(target).toBeDisabled();
  });

  test('validators — length', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-validator-length');
    const field = page.locator('#lenField');
    await field.click();
    await field.fill('ab');
    await field.blur();
    await expect(page.locator('.error-message').first()).toBeVisible();
    await field.fill('abcd');
    await field.blur();
    await expect(page.locator('.error-message')).toHaveCount(0);
  });

  test('validators — range on number', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-validator-range');
    const field = page.locator('p-inputmask#rangeField input');
    await field.click();
    await field.fill('3');
    await field.blur();
    await expect(page.locator('.error-message').first()).toBeVisible();
    await field.fill('8');
    await field.blur();
    await expect(page.locator('.error-message')).toHaveCount(0);
  });

  test('validators — custom', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-validator-custom');
    const field = page.locator('#customField');
    await field.click();
    await field.fill('no-digit');
    await field.blur();
    await expect(page.locator('.error-message').first()).toContainText(/pattern/i);
    await field.fill('a1');
    await field.blur();
    await expect(page.locator('.error-message')).toHaveCount(0);
  });

  test('validators — email', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-validator-email');
    const field = page.locator('#emailField');
    await field.click();
    await field.fill('not-an-email');
    await field.blur();
    await expect(page.locator('.error-message').first()).toBeVisible();
    await field.fill('ok@example.com');
    await field.blur();
    await expect(page.locator('.error-message')).toHaveCount(0);
  });

  test('validators — required clears calendar showButtonBar', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-validator-required-calendar');
    await expect(page.locator('p-datepicker#reqCal .p-datepicker-buttonbar')).toHaveCount(0);
  });

  test('placeAt — moves control before referenced property', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-place-at');
    const order = await page.evaluate(() => {
      const root = document.querySelector('[data-testid^="harness-forms-smz-form-input-builder-place-at"]') ?? document.body;
      const nodes = root.querySelectorAll('.input__control__wrapper');
      return Array.from(nodes).map((n) => (n.querySelector('label')?.textContent?.trim() ?? ''));
    });
    expect(order).toEqual(['Third', 'First', 'Second']);
  });

  test('group getter — second field after returning from input.group', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-input-builder-group-getter-chain');
    await expect(page.getByText('Chain first *', { exact: true })).toBeVisible();
    await expect(page.getByText('Chain second', { exact: true })).toBeVisible();
  });
});
