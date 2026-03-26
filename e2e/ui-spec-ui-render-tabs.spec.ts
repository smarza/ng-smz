import { expect, test } from '@playwright/test';

test.describe('UI spec + ui-spec-host tabs (FR-022)', () => {
  test('shows PrimeNG tabs with three panels', async ({ page }) => {
    await page.goto('/ui-spec-ui-render');

    const tabs = page.getByTestId('ui-spec-ui-render-tabs');

    await expect(tabs).toBeVisible({ timeout: 30_000 });

    await expect(page.getByTestId('ui-spec-ui-render-tab-panel-json')).toBeVisible();

    await page.getByRole('tab', { name: 'Fluent builder' }).click();
    await expect(page.getByTestId('ui-spec-ui-render-tab-panel-builder')).toBeVisible();

    await page.getByRole('tab', { name: 'From API' }).click();
    await expect(page.getByTestId('ui-spec-ui-render-tab-panel-api')).toBeVisible();

    await page.getByRole('tab', { name: 'Static JSON (assets)' }).click();

    await expect(page.getByRole('tab', { name: 'Static JSON (assets)' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Fluent builder' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'From API' })).toBeVisible();
  });

  test('API tab exposes fetch controls without loading a spec until fetch', async ({ page }) => {
    await page.goto('/ui-spec-ui-render');

    await page.getByRole('tab', { name: 'From API' }).click();

    await expect(page.getByTestId('ui-spec-ui-render-fetch-list')).toBeVisible();
    await expect(page.getByTestId('ui-spec-ui-render-fetch-form')).toBeVisible();

    const apiPanel = page.getByTestId('ui-spec-ui-render-tab-panel-api');

    await expect(apiPanel.locator('[data-testid="ui-declarative-renderer-valid"]')).toHaveCount(0);
  });
});
