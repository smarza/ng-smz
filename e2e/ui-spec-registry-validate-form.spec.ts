import { expect, test, type Page } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

async function readRegistryActionLog(page: Page, actionLogTestId: string): Promise<Record<string, unknown>> {
  const actionLog = page.getByTestId(actionLogTestId);
  const raw = await actionLog.locator('pre').innerText();

  if (raw.trim() === '') {
    return {};
  }

  return JSON.parse(raw) as Record<string, unknown>;
}

test.describe('Registry validateForm + submit_form demo (Phase 6)', () => {
  test('submit_form only emits after validateForm marks state valid', async ({ page }) => {
    await page.goto('/demos/registry-validate-form');

    await expect(page.getByTestId('registry-validate-form-demo-preview').getByTestId('ui-declarative-renderer-valid')).toBeVisible({
      timeout: 30_000,
    });

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.getByTestId('registry-validate-form-demo-action-log').locator('pre')).toHaveText('');

    await page.getByRole('textbox', { name: 'Email' }).fill('a@b.c');
    await page.getByRole('button', { name: 'Run validateForm' }).click();

    await expect(page.getByTestId('registry-validate-form-demo-validation-json')).toContainText('"valid": true');

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect
      .poll(async () => {
        const entry = await readRegistryActionLog(page, 'registry-validate-form-demo-action-log');

        return entry.actionName;
      })
      .toBe('submit_form');
  });
});
