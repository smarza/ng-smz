import { expect, test } from '@playwright/test';

test.describe('Protocol §2 form controls demo', () => {
  test('loads declarative form smoke with SmzFormGroup protocol props and all field kinds', async ({ page }) => {
    await page.goto('/protocol-forms');

    await expect(page.getByTestId('protocol-forms-demo-root')).toBeVisible();

    const preview = page.getByTestId('protocol-forms-demo-preview');

    await expect(preview).toBeVisible();

    await expect(page.getByTestId('protocol-forms-demo-root').locator('.registry-handler-demo__title')).toBeVisible();

    await expect(preview.getByText('SmzFormGroup (protocol smoke)', { exact: true })).toBeVisible();

    const fieldLabelTexts = [
      'Plain text',
      'Telephone (tel variant)',
      'Website (url variant)',
      'Search (search variant)',
      'Email *',
      'Password',
      'Notes',
      'Phone mask',
      'Content mask',
      'Accept terms',
      'Notifications',
      'Plan',
      'Units (integer)',
      'Amount (decimal)',
      'Price',
      'Start date',
      'Accent color',
      'Country',
      'Tags',
      'Roles',
      'Region',
      'City (linked)',
      'Region teams (linked multiselect)',
      'File upload',
      'Editable list',
      'Tag area',
      'Autocomplete tag area',
      'Tree field',
      'Lookup code',
      'Disabled field (common props sample)',
    ];

    for (const text of fieldLabelTexts) {
      await expect(preview.getByText(text, { exact: true }).first()).toBeVisible();
    }

    await expect(
      preview.getByRole('textbox', { name: 'Disabled field (common props sample)' }),
    ).toBeDisabled();

    await expect(preview.getByRole('button', { name: 'Submit' })).toBeVisible();
  });
});
