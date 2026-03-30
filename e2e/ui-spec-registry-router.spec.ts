import { expect, test } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

test.describe('Registry Router handler demo (US3)', () => {
  test('navigates to an allowlisted route from a Link navigate action', async ({ page }) => {
    await page.goto('/demos/registry-router');

    await expect(page.getByTestId('registry-router-demo-preview').getByTestId('ui-declarative-renderer-valid')).toBeVisible({
      timeout: 30_000,
    });

    await page.getByRole('button', { name: 'Navigate to UI spec host demo' }).click();

    await expect(page).toHaveURL(/\/ui-spec-ui-render$/);
  });
});
