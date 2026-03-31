import { expect, test, type Page } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

async function gotoUiSpecUiRenderDemo(page: Page): Promise<void> {
  await page.goto('/ui-spec-ui-render');

  const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

  await expect(jsonColumn.getByTestId('ui-declarative-renderer-valid')).toBeVisible({ timeout: 30_000 });
  await expect(jsonColumn.locator('#email')).toBeVisible();
}

async function readActionLogObject(page: Page): Promise<Record<string, unknown>> {
  const jsonTabActionLog = page.getByTestId('ui-spec-ui-render-split-json').getByTestId('ui-spec-ui-render-action-log');

  const raw = await jsonTabActionLog.locator('pre').innerText();

  if (raw.trim() === '') {
    return {};
  }

  return JSON.parse(raw) as Record<string, unknown>;
}

async function readLastBeforeCatalogPreExecution(page: Page): Promise<Record<string, unknown>> {
  const pre = page.getByTestId('ui-spec-ui-render-last-before-catalog-json');

  const raw = await pre.innerText();

  if (raw.trim() === '') {
    return {};
  }

  return JSON.parse(raw) as Record<string, unknown>;
}

test.describe('UI spec + ui-spec-host actions (US2)', () => {
  test('emits exactly one submit action with valid true when fields satisfy validators', async ({ page }) => {
    await gotoUiSpecUiRenderDemo(page);

    const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

    await jsonColumn.locator('#email').fill('hello@example.com');
    await jsonColumn.locator('#password input').fill('secret');
    await jsonColumn.getByTestId('smz-json-button-submit').click();

    await expect
      .poll(async () => {
        const pollEntry = await readActionLogObject(page);

        return pollEntry.actionName;
      })
      .toBe('submit_form');

    const submitEntry = await readActionLogObject(page);

    expect(submitEntry).toMatchObject({
      actionName: 'submit_form',
      params: { formId: 'login-form' },
      formContext: {
        formId: 'login-form',
        valid: true,
        dirty: true,
        touched: true,
      },
    });
  });

  test('emits exactly one navigate action per link activation (SC-004)', async ({ page }) => {
    await gotoUiSpecUiRenderDemo(page);

    const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

    await expect(jsonColumn.getByTestId('smz-json-link-forgot-password')).toBeVisible();
    await jsonColumn.getByTestId('smz-json-link-forgot-password').click();

    await expect
      .poll(async () => {
        const pollEntry = await readActionLogObject(page);

        return pollEntry.actionName;
      })
      .toBe('navigate');

    const navigateEntry = await readActionLogObject(page);

    expect(navigateEntry).toMatchObject({
      actionName: 'navigate',
      destination: '/forgot-password',
      params: { to: '/forgot-password' },
    });
  });

  test('emits one invalid submit with valid false and shows field validation messages', async ({ page }) => {
    await gotoUiSpecUiRenderDemo(page);

    const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

    await jsonColumn.getByTestId('smz-json-button-submit').click();

    await expect
      .poll(async () => {
        const pollEntry = await readActionLogObject(page);

        return pollEntry.actionName;
      })
      .toBe('submit_form');

    const invalidSubmitEntry = await readActionLogObject(page);

    expect(invalidSubmitEntry).toMatchObject({
      actionName: 'submit_form',
      params: { formId: 'login-form' },
      formContext: {
        formId: 'login-form',
        valid: false,
      },
    });

    await expect(jsonColumn.getByTestId('ui-declarative-renderer-valid').getByText('Campo obrigatório.')).toHaveCount(2);
  });

  test('cancelDefault (veto): link navigate does not emit action when veto checkbox is checked (FR-003)', async ({
    page,
  }) => {
    await gotoUiSpecUiRenderDemo(page);

    const jsonColumn = page.getByTestId('ui-spec-ui-render-column-json');

    await page.getByTestId('ui-spec-ui-render-veto-checkbox').check();

    await expect(jsonColumn.getByTestId('smz-json-link-forgot-password')).toBeVisible();
    await jsonColumn.getByTestId('smz-json-link-forgot-password').click();

    await expect(page.getByTestId('ui-spec-ui-render-last-before-catalog-json')).toBeVisible({ timeout: 15_000 });

    const preExecution = await readLastBeforeCatalogPreExecution(page);

    expect(preExecution).toMatchObject({
      actionName: 'navigate',
      defaultHandlerVetoed: true,
    });

    const actionLog = await readActionLogObject(page);

    expect(actionLog['actionName']).toBeUndefined();
  });
});
