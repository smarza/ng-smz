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

test.describe('Registry HTTP handler demo (US3)', () => {
  test('performs allowlisted GET and exposes apiCall in the action log', async ({ page }) => {
    await page.goto('/demos/registry-http');

    await expect(page.getByTestId('registry-http-demo-preview').getByTestId('ui-declarative-renderer-valid')).toBeVisible({
      timeout: 30_000,
    });

    const responsePromise = page.waitForResponse(
      (response) =>
        response.url().includes('registry-http-probe.json') &&
        response.request().method() === 'GET' &&
        response.status() === 200,
    );

    await page.getByRole('button', { name: 'Run allowlisted GET' }).click();

    await responsePromise;

    await expect
      .poll(async () => {
        const entry = await readRegistryActionLog(page, 'registry-http-demo-action-log');

        return entry.actionName;
      })
      .toBe('apiCall');

    const finalEntry = await readRegistryActionLog(page, 'registry-http-demo-action-log');

    expect(finalEntry).toMatchObject({
      actionName: 'apiCall',
      params: {
        method: 'GET',
        url: '/assets/ui-spec/registry-http-probe.json',
      },
    });
  });
});
