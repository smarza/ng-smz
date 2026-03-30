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

test.describe('Registry dispatch handler demo (US3)', () => {
  test('emits dispatch with NGXS-style type string in the action log', async ({ page }) => {
    await page.goto('/demos/registry-dispatch');

    await expect(page.getByTestId('registry-dispatch-demo-preview').getByTestId('ui-declarative-renderer-valid')).toBeVisible({
      timeout: 30_000,
    });

    await page.getByRole('button', { name: 'Emit dispatch action' }).click();

    await expect
      .poll(async () => {
        const entry = await readRegistryActionLog(page, 'registry-dispatch-demo-action-log');

        return entry.actionName;
      })
      .toBe('dispatch');

    const finalEntry = await readRegistryActionLog(page, 'registry-dispatch-demo-action-log');

    expect(finalEntry).toMatchObject({
      actionName: 'dispatch',
      params: {
        type: '[UiSpecDemo] RegistryDispatch',
        payload: { scenario: 'isolated-registry-dispatch' },
      },
    });
  });
});
