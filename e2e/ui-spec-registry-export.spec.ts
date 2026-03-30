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

test.describe('Registry export_data demo (Phase 6)', () => {
  test('emits export_data in the action log', async ({ page }) => {
    await page.goto('/demos/registry-export');

    await expect(page.getByTestId('registry-export-demo-preview').getByTestId('ui-declarative-renderer-valid')).toBeVisible({
      timeout: 30_000,
    });

    await page.getByRole('button', { name: 'Export JSON' }).click();

    await expect
      .poll(async () => {
        const entry = await readRegistryActionLog(page, 'registry-export-demo-action-log');

        return entry.actionName;
      })
      .toBe('export_data');

    const finalEntry = await readRegistryActionLog(page, 'registry-export-demo-action-log');

    expect(finalEntry).toMatchObject({
      actionName: 'export_data',
      params: {
        format: 'json',
      },
    });
  });
});
