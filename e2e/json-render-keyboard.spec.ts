import { expect, test } from '@playwright/test';

test.describe('JSON render keyboard flow (SC-006)', () => {
  test('completes login interactions using keyboard only from the email field', async ({ page }) => {
    await page.goto('/json-render');

    await expect(page.getByTestId('smz-json-renderer-valid')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();

    await page.locator('#email').focus();
    await page.keyboard.type('keyboard-user@example.com');
    await page.keyboard.press('Tab');
    await page.keyboard.type('s3cret');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');

    let focusedSubmitButton = false;

    for (let attempt = 0; attempt < 25; attempt += 1) {
      focusedSubmitButton = await page.evaluate(() => {
        const active = document.activeElement;

        if (active === null) {
          return false;
        }

        return active.getAttribute('data-testid') === 'smz-json-button-submit';
      });

      if (focusedSubmitButton) {
        break;
      }

      await page.keyboard.press('Tab');
    }

    expect(focusedSubmitButton).toBe(true);
    await page.keyboard.press('Enter');

    await expect
      .poll(async () => {
        const submitLogRaw = await page.getByTestId('json-render-action-log').innerText();

        return (JSON.parse(submitLogRaw) as unknown[]).length;
      })
      .toBe(1);

    const afterSubmitRaw = await page.getByTestId('json-render-action-log').innerText();
    const afterSubmitLog = JSON.parse(afterSubmitRaw) as Array<Record<string, unknown>>;

    expect(afterSubmitLog[0]).toMatchObject({
      type: 'submit',
      formId: 'login-form',
      valid: true,
    });

    let focusedForgotLink = false;

    for (let attempt = 0; attempt < 25; attempt += 1) {
      focusedForgotLink = await page.evaluate(() => {
        const active = document.activeElement;

        if (active === null) {
          return false;
        }

        return active.getAttribute('data-testid') === 'smz-json-link-forgot-password';
      });

      if (focusedForgotLink) {
        break;
      }

      await page.keyboard.press('Tab');
    }

    expect(focusedForgotLink).toBe(true);
    await page.keyboard.press('Enter');

    await expect
      .poll(async () => {
        const linkLogRaw = await page.getByTestId('json-render-action-log').innerText();

        return (JSON.parse(linkLogRaw) as unknown[]).length;
      })
      .toBe(2);

    const afterLinkRaw = await page.getByTestId('json-render-action-log').innerText();
    const afterLinkLog = JSON.parse(afterLinkRaw) as Array<Record<string, unknown>>;

    expect(afterLinkLog[1]).toEqual({
      type: 'navigate',
      to: '/forgot-password',
    });
  });
});
