import { expect, test, type Page } from '@playwright/test';

const protectedFormUrl = '/login-return/target?tab=details&id=42';
const protectedSsoUrl = '/login-return/target?tab=details&id=42&mode=sso';

async function clearAuthenticationStorage(page: Page): Promise<void> {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
}

test.describe('return to attempted route after login', () => {
  test.beforeEach(async ({ page }) => {
    await clearAuthenticationStorage(page);
  });

  test('form login returns to the protected URL with the original query params', async ({ page }) => {
    await page.goto(protectedFormUrl);

    await expect(page).toHaveURL(/\/login-return\/login/);
    await page.getByTestId('login-return-form-button').click();

    await expect(page.getByTestId('login-return-target-title')).toBeVisible();
    await expect(page).toHaveURL(/\/login-return\/target\?/);
    await expect(page).toHaveURL(/tab=details/);
    await expect(page).toHaveURL(/id=42/);
    await expect(page.getByTestId('login-return-query-tab')).toHaveText('details');
    await expect(page.getByTestId('login-return-query-id')).toHaveText('42');
  });

  test('SSO mock login returns to the protected URL with the original query params', async ({ page }) => {
    await page.goto(protectedSsoUrl);

    await expect(page).toHaveURL(/\/login-return\/login/);
    await page.getByTestId('login-return-sso-button').click();

    await expect(page.getByTestId('login-return-target-title')).toBeVisible({ timeout: 15_000 });
    await expect(page).toHaveURL(/\/login-return\/target\?/);
    await expect(page.getByTestId('login-return-query-tab')).toHaveText('details');
    await expect(page.getByTestId('login-return-query-id')).toHaveText('42');
    await expect(page.getByTestId('login-return-query-mode')).toHaveText('sso');
  });

  test('direct visit to login falls back to authenticatedRoot', async ({ page }) => {
    await page.goto('/login-return/login');

    await page.getByTestId('login-return-form-button').click();

    await expect(page.getByRole('heading', { name: 'Return to attempted route' })).toBeVisible();
    await expect(page).toHaveURL(/\/login-return\/?$/);
  });
});
