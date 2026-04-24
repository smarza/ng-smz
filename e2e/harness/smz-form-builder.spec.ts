import { expect, test } from '@playwright/test';
import { getHarnessFormsTestId, navigateToHarnessFormCase } from '../helpers/harness-forms-navigation';

const contractIds = [
  'build-rejects-duplicate-property-names',
  'nested-separator-rejects-dot',
  'apply-values-requires-group',
  'apply-data-requires-group',
  'from-ui-definition-single-use',
  'dialog-getter-round-trip',
  'from-ui-definition-entry',
  'nested-separator-accepted',
] as const;

test.describe('SmzFormBuilder', () => {
  test('static contracts (throws, dialog, fromUiDefinition entry)', async ({ page }) => {
    await page.goto('/harness/form-builder-contracts');

    await expect(page.getByTestId('harness-form-builder-contracts-root')).toBeVisible();

    for (const id of contractIds) {
      const row = page.getByTestId(`harness-form-contract-${id}`);
      await expect(row).toBeVisible();
      await expect(row).toHaveAttribute('data-pass', 'true');
    }
  });

  test('group — creates a visible group heading', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-group');
    await expect(page.getByTestId(getHarnessFormsTestId('smz-form-builder-group'))).toBeVisible();
    await expect(page.getByText('Harness group heading', { exact: true })).toBeVisible();
  });

  test('build — duplicate property names surface as config error in the host', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-duplicate-config');
    await expect(page.getByTestId(getHarnessFormsTestId('smz-form-builder-duplicate-config'))).toBeVisible();
    await expect(page.getByText('Error', { exact: true })).toBeVisible();
  });

  test('debugMode — form still renders', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-debug');
    await expect(page.getByLabel('Debug field')).toBeVisible();
  });

  test('disableFlattenResponse + withNestedResponseKeySeparator — nested data object', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-nested-response');
    await expect(page.getByTestId('harness-form-last-data-json')).toContainText('parent');
    const jsonText = await page.getByTestId('harness-form-last-data-json').textContent();
    const parsed = JSON.parse(jsonText ?? '{}') as { parent?: { leaf?: string } };
    expect(parsed.parent?.leaf).toBe('leaf-value');
  });

  test('flattenResponse default — flat keys in response data', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-flat-response');
    const jsonText = await page.getByTestId('harness-form-last-data-json').textContent();
    const parsed = JSON.parse(jsonText ?? '{}') as { flatA?: string; flatB?: string };
    expect(parsed.flatA).toBe('one');
    expect(parsed.flatB).toBe('two');
  });

  test('runCustomFunctionsOnLoad — invokes custom behavior on load', async ({ page }) => {
    await page.goto('/harness/forms/smz-form-builder-run-custom-on-load');
    const count = await page.evaluate(() => {
      const globalRecord = globalThis as unknown as { smzHarnessCustomBehaviorCount?: number };
      return globalRecord.smzHarnessCustomBehaviorCount ?? 0;
    });
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('emitAllOutputsOnLoad — raises initialStateChanged', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-emit-all-outputs');
    await expect(page.getByTestId('harness-form-initial-state-count')).toHaveText(/^[1-9]/);
  });

  test('setCustomBehavior — runs after user-driven change emission', async ({ page }) => {
    await page.goto('/harness/forms/smz-form-builder-custom-behavior');
    await expect(page.getByTestId('harness-form-status-change-count')).toHaveText('0');
    await page.getByLabel('Custom behavior field').fill('x');
    await expect.poll(async () => page.getByTestId('harness-form-status-change-count').innerText()).not.toBe('0');
    const count = await page.evaluate(() => {
      const globalRecord = globalThis as unknown as { smzHarnessCustomBehaviorCount?: number };
      return globalRecord.smzHarnessCustomBehaviorCount ?? 0;
    });
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('setDebounceTime — delays status emission after change', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-debounce');
    await expect(page.getByTestId('harness-form-status-change-count')).toHaveText('0');
    await page.getByLabel('Debounced field').fill('debounced');
    await expect(page.getByTestId('harness-form-status-change-count')).toHaveText('0');
    await expect.poll(
      async () => page.getByTestId('harness-form-status-change-count').innerText(),
      { timeout: 5000 },
    ).not.toBe('0');
  });

  test('applyValues — sets control defaults', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-apply-values');
    await expect(page.getByLabel('Preseed')).toHaveValue('from applyValues');
  });

  test('applyData — merges plain values and simple entities by id (debug branch)', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-apply-data');
    const jsonText = await page.getByTestId('harness-form-last-data-json').textContent();
    const parsed = JSON.parse(jsonText ?? '{}') as { plainTitle?: string; ownerId?: string };
    expect(parsed.plainTitle).toBe('Merged plain');
    expect(parsed.ownerId).toBe('2');
  });

  test('setCustomValidator — gates validity until rule passes', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-custom-validator');
    await expect(page.getByTestId('harness-form-last-is-valid')).toHaveText('false');
    await page.getByLabel('Title gate').fill('accepted');
    await expect.poll(async () => page.getByTestId('harness-form-last-is-valid').innerText()).toBe('true');
  });

  test('showMultipleErrorsMessages — lists more than one validation message', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-multiple-errors');
    const field = page.getByLabel('Multi validation field');
    await field.click();
    await field.fill('ab');
    await field.blur();
    const error = page.locator('.error-message').first();
    await expect(error).toBeVisible();
    await expect(error).toContainText(',');
  });

  test('emitChangesOnFocusExit — skips initial status then emits after blur', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-blur-emit');
    await expect(page.getByTestId('harness-form-status-change-count')).toHaveText('0');
    const field = page.getByLabel('Blur field');
    await field.fill('after blur');
    await field.blur();
    await expect.poll(async () => page.getByTestId('harness-form-status-change-count').innerText()).not.toBe('0');
  });

  test('emitChangesOnAllChanges — emits on value changes', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-change-emit');
    await expect.poll(async () => page.getByTestId('harness-form-status-change-count').innerText()).not.toBe('0');
    const before = await page.getByTestId('harness-form-status-change-count').innerText();
    await page.getByLabel('Live field').fill('typed');
    await expect.poll(async () => page.getByTestId('harness-form-status-change-count').innerText()).not.toBe(before);
  });

  test('avoidEmitChangesOnLoad — no status until interaction', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-avoid-emit-load');
    await expect(page.getByTestId('harness-form-status-change-count')).toHaveText('0');
    await page.getByLabel('Slow field').fill('now');
    await expect.poll(async () => page.getByTestId('harness-form-status-change-count').innerText()).not.toBe('0');
  });

  test('enableSubmitOnEnter — emits submit when Enter is pressed in a valid form', async ({ page }) => {
    await navigateToHarnessFormCase(page, 'smz-form-builder-submit-enter');
    await expect(page.getByTestId('harness-form-submit-count')).toHaveText('0');
    await page.getByLabel('Press enter here').press('Enter');
    await expect(page.getByTestId('harness-form-submit-count')).toHaveText('1');
  });
});
