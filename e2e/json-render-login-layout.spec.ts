import { expect, test } from '@playwright/test';

test.describe('JSON render login layout (ui-spec-demo)', () => {
  test('shows heading and interactive login structure from declarative spec', async ({ page }) => {
    await page.goto('/json-render');

    await expect(page.getByTestId('json-render-demo')).toBeVisible();
    await expect(page.getByTestId('smz-json-renderer-valid')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await expect(page.getByTestId('smz-json-form-login-form')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
  });

  test('label swap: invalid spec shows validation panel and hides happy-path renderer', async ({ page }) => {
    await page.goto('/json-render');

    await expect(page.getByTestId('smz-json-renderer-valid')).toBeVisible();

    await page.getByRole('button', { name: /invalid spec/i }).click();

    await expect(page.getByTestId('smz-json-renderer-invalid')).toBeVisible();
    await expect(page.getByTestId('json-render-demo-validation-panel')).toBeVisible();
  });
});
