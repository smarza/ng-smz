import { expect, test, type Page } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

async function gotoJsonRenderDemo(page: Page): Promise<void> {
  await page.goto('/json-render');
  await expect(page.getByTestId('smz-json-renderer-valid')).toBeVisible();
  await expect(page.locator('#email')).toBeVisible();
}

async function readActionLogLength(page: Page): Promise<number> {
  const raw = await page.getByTestId('json-render-action-log').innerText();

  return (JSON.parse(raw) as unknown[]).length;
}

test.describe('JSON render actions (US2)', () => {
  test('emits exactly one submit action with valid true when fields satisfy validators', async ({ page }) => {
    await gotoJsonRenderDemo(page);

    await page.locator('#email').fill('hello@example.com');
    await page.locator('#password input').fill('secret');
    await page.getByTestId('smz-json-button-submit').click();

    await expect.poll(async () => readActionLogLength(page)).toBe(1);

    const raw = await page.getByTestId('json-render-action-log').innerText();
    const log = JSON.parse(raw) as Array<Record<string, unknown>>;

    expect(log[0]).toMatchObject({
      type: 'submit',
      formId: 'login-form',
      valid: true,
      dirty: true,
      touched: true,
    });
  });

  test('emits exactly one navigate action per link activation (SC-004)', async ({ page }) => {
    await gotoJsonRenderDemo(page);

    await expect(page.getByTestId('smz-json-link-forgot-password')).toBeVisible();
    await page.getByTestId('smz-json-link-forgot-password').click();

    await expect.poll(async () => readActionLogLength(page)).toBe(1);

    const raw = await page.getByTestId('json-render-action-log').innerText();
    const log = JSON.parse(raw) as Array<Record<string, unknown>>;

    expect(log[0]).toEqual({
      type: 'navigate',
      to: '/forgot-password',
    });
  });

  test('emits one invalid submit with valid false and shows field validation messages', async ({ page }) => {
    await gotoJsonRenderDemo(page);

    await page.getByTestId('smz-json-button-submit').click();

    await expect.poll(async () => readActionLogLength(page)).toBe(1);

    const raw = await page.getByTestId('json-render-action-log').innerText();
    const log = JSON.parse(raw) as Array<Record<string, unknown>>;

    expect(log[0]).toMatchObject({
      type: 'submit',
      formId: 'login-form',
      valid: false,
    });

    await expect(page.getByTestId('smz-json-renderer-valid').getByText('Campo obrigatório.')).toHaveCount(2);
  });

  test('each additional submit click adds exactly one more action entry', async ({ page }) => {
    await gotoJsonRenderDemo(page);

    const submitButton = page.getByTestId('smz-json-button-submit');

    await submitButton.click();
    await expect.poll(async () => readActionLogLength(page)).toBe(1);

    await submitButton.click({ delay: 50 });

    await expect.poll(async () => readActionLogLength(page)).toBe(2);
  });
});
