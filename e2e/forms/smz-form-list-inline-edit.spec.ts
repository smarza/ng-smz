import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  getDemoFormsUseCaseTestId,
  navigateToFormsUseCase,
} from '../helpers/demos-forms-navigation';

const useCaseId = 'list-inline-crud';

function getSection(page: Page): Locator {
  return page.getByTestId(getDemoFormsUseCaseTestId(useCaseId));
}

function getRows(section: Locator): Locator {
  return section.locator('li[role="option"]');
}

function getEditButton(row: Locator): Locator {
  return row.locator('button:has(.fa-pencil)');
}

async function openInlineEditor(page: Page, rowIndex: number): Promise<{ section: Locator; row: Locator; editor: Locator }> {
  await navigateToFormsUseCase(page, useCaseId);

  const section = getSection(page);
  const row = getRows(section).nth(rowIndex);

  await row.click();
  await getEditButton(row).click();

  return { section, row, editor: row.locator('input[type="text"]') };
}

test.describe('smz-input-list inline edit', () => {
  test('first selection followed by the pencil opens the editor with the item value', async ({ page }) => {
    const { row, editor } = await openInlineEditor(page, 0);

    await expect(editor).toBeVisible();
    await expect(editor).toHaveValue('Option 1');
    await expect(row.locator('button:has(.fa-check)')).toBeVisible();
    await expect(row.locator('button:has(.fa-xmark)')).toBeVisible();
  });

  test('typed characters, including spaces, are inserted in the editor', async ({ page }) => {
    const { editor } = await openInlineEditor(page, 1);

    await editor.click();
    await editor.press('Control+a');
    await page.keyboard.type('Main Deck 7');

    await expect(editor).toHaveValue('Main Deck 7');
  });

  test('arrow up and down keep the focus in the editor', async ({ page }) => {
    const { editor } = await openInlineEditor(page, 1);

    await editor.click();
    await page.keyboard.press('ArrowDown');
    await expect(editor).toBeFocused();

    await page.keyboard.press('ArrowUp');
    await expect(editor).toBeFocused();
  });

  test('Enter confirms the edit and renames the item', async ({ page }) => {
    const { section, editor } = await openInlineEditor(page, 1);

    await editor.fill('Renamed item');
    await editor.press('Enter');

    await expect(editor).toHaveCount(0);
    await expect(getRows(section).nth(1)).toContainText('Renamed item');
    await expect(getRows(section)).toHaveCount(3);
  });

  test('cancel closes the editor and the list accepts selection again', async ({ page }) => {
    const { section, row, editor } = await openInlineEditor(page, 0);

    await editor.fill('Discarded');
    await row.locator('button:has(.fa-xmark)').click();

    await expect(editor).toHaveCount(0);
    await expect(row).toContainText('Option 1');

    const other = getRows(section).nth(2);
    await other.click();
    await expect(other).toHaveAttribute('aria-selected', 'true');
    await expect(getEditButton(other)).toBeVisible();
  });

  test('Enter on the focused pencil opens the editor', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    const row = getRows(section).nth(0);

    await row.click();
    await getEditButton(row).focus();
    await page.keyboard.press('Enter');

    const editor = row.locator('input[type="text"]');
    await expect(editor).toBeVisible();
    await expect(editor).toHaveValue('Option 1');
  });
});

test.describe('smz-input-list undo changes', () => {
  test('undo restores the displayed items and later edits start from the restored list', async ({ page }) => {
    await navigateToFormsUseCase(page, useCaseId);

    const section = getSection(page);
    const rows = getRows(section);
    const hasUnsavedChanges = page.getByTestId(`form-status-${useCaseId}`);

    await rows.nth(1).click();
    await rows.nth(1).locator('button:has(.fa-trash)').click();
    await expect(rows).toHaveText(['Option 1', 'Option 3']);
    await expect(hasUnsavedChanges).toHaveText('true');

    await page.getByTestId(`form-undo-${useCaseId}`).dispatchEvent('click');

    await expect(hasUnsavedChanges).toHaveText('false');
    await expect(rows).toHaveText(['Option 1', 'Option 2', 'Option 3']);

    // Uma edicao depois do descarte parte da lista restaurada, sem trazer de volta o que foi descartado.
    await rows.nth(0).click();
    await rows.nth(0).locator('button:has(.fa-trash)').click();
    await expect(rows).toHaveText(['Option 2', 'Option 3']);
  });

  test('undo while the inline editor is open closes the editor', async ({ page }) => {
    const { section, editor } = await openInlineEditor(page, 0);

    await editor.fill('Pending rename');
    await page.getByTestId(`form-undo-${useCaseId}`).dispatchEvent('click');

    await expect(editor).toHaveCount(0);
    await expect(getRows(section)).toHaveText(['Option 1', 'Option 2', 'Option 3']);
  });
});
