import { expect, test } from '@playwright/test';

/**
 * US3b: host `stateBindingChange` must surface when the user edits a field declared with `{ "$bindState": "/form/..." }`.
 * The demo logs `console.log('stateBindingChange', event)` for observability.
 */
test.describe('UI spec stateBindingChange (US3b)', () => {
  test('console logs stateBindingChange after typing in a $bindState email field (Static JSON tab)', async ({ page }) => {
    const consoleLines: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'log') {
        consoleLines.push(msg.text());
      }
    });

    await page.goto('/ui-spec-ui-render');

    const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

    await expect(jsonColumn.getByTestId('ui-declarative-renderer-valid')).toBeVisible({ timeout: 30_000 });
    await expect(jsonColumn.locator('#email')).toBeVisible();

    await jsonColumn.locator('#email').fill('e2e-state-binding@example.com');

    await expect
      .poll(
        () =>
          consoleLines.some(
            (line) =>
              line.includes('stateBindingChange') &&
              (line.includes('/form/email') || line.includes('state_patch')),
          ),
        { timeout: 15_000 },
      )
      .toBe(true);
  });
});
