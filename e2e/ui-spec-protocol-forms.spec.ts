import { expect, test } from '@playwright/test';

test.describe('Protocol §2 form controls demo', () => {
  test('loads declarative form smoke page', async ({ page }) => {
    await page.goto('/demos/protocol-forms');

    await expect(page.getByTestId('protocol-forms-demo-root')).toBeVisible();

    await expect(page.getByTestId('protocol-forms-demo-preview')).toBeVisible();

    await expect(page.getByTestId('protocol-forms-demo-root').locator('.registry-handler-demo__title')).toBeVisible();

    await expect(page.getByLabel('Plain text')).toBeVisible();

    await expect(page.getByLabel('Email')).toBeVisible();

    await expect(page.getByLabel('Notes')).toBeVisible();

    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });
});
