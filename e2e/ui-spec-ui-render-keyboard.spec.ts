import { expect, test } from '@playwright/test';

test.describe('UI spec + ui-spec-host keyboard flow (SC-007)', () => {
  test('completes login interactions using keyboard only from the email field', async ({ page }) => {
    await page.goto('/ui-spec-ui-render');

    const jsonTabActionLog = page.getByTestId('ui-spec-ui-render-split-json').getByTestId('ui-spec-ui-render-action-log');

    const actionLogJsonText = async (): Promise<string> => jsonTabActionLog.locator('pre').innerText();

    const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

    await expect(jsonColumn.getByTestId('ui-declarative-renderer-valid')).toBeVisible({ timeout: 30_000 });
    await expect(jsonColumn.locator('#email')).toBeVisible();

    await jsonColumn.locator('#email').focus();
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
        const submitLogRaw = await actionLogJsonText();

        if (submitLogRaw.trim() === '') {
          return '';
        }

        return (JSON.parse(submitLogRaw) as Record<string, unknown>).actionName;
      })
      .toBe('submit_form');

    const afterSubmitRaw = await actionLogJsonText();
    const afterSubmitEntry = JSON.parse(afterSubmitRaw) as Record<string, unknown>;

    expect(afterSubmitEntry).toMatchObject({
      actionName: 'submit_form',
      params: { formId: 'login-form' },
      formContext: {
        formId: 'login-form',
        valid: true,
      },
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
    await jsonColumn.getByTestId('smz-json-link-forgot-password').press('Enter', { noWaitAfter: true });

    await expect
      .poll(async () => {
        const linkLogRaw = await actionLogJsonText();

        if (linkLogRaw.trim() === '') {
          return '';
        }

        return (JSON.parse(linkLogRaw) as Record<string, unknown>).actionName;
      })
      .toBe('navigate');

    const afterLinkRaw = await actionLogJsonText();
    const afterLinkEntry = JSON.parse(afterLinkRaw) as Record<string, unknown>;

    expect(afterLinkEntry).toMatchObject({
      actionName: 'navigate',
      destination: '/forgot-password',
      params: { to: '/forgot-password' },
    });
  });
});
