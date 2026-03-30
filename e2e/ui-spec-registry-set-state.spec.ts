import { expect, test } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

test.describe('Registry setState demo (Phase 6)', () => {
  test('merges setState into spec.state.demoFlag', async ({ page }) => {
    await page.goto('/demos/registry-set-state');

    await expect(page.getByTestId('registry-set-state-demo-preview').getByTestId('ui-declarative-renderer-valid')).toBeVisible({
      timeout: 30_000,
    });

    await expect(page.getByTestId('registry-set-state-demo-flag')).toContainText('false');

    await page.getByRole('button', { name: 'Set demo flag' }).click();

    await expect(page.getByTestId('registry-set-state-demo-flag')).toContainText('true');
  });
});
