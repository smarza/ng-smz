import { expect, test } from '@playwright/test';
import {
  SCRATCH_THEME,
  THEME_EDITOR_DRAFT_KEY,
  buildScratchTheme,
  editorPanel,
  editorPart,
  expectAppStyles,
  expectChangeCount,
  importTheme,
  openEditor,
  openEditorHost,
  readAppStyles,
  readChangeCount,
  readExport,
  selectEditorTab,
} from '../helpers/theme-editor';

/**
 * Theme editor of `@ngx-smz/core` (ng-smz#100), opened from the demos app: create a theme from scratch, history,
 * export and import, draft in `localStorage`, refused import and the CLI fallback of the "Salvar" tab.
 * Functional assertions only: the look of the panel is covered by `e2e/design-system/gallery-visual.spec.ts`.
 */

test.describe('editor de tema', () => {
  test.beforeEach(async ({ page }) => {
    await openEditorHost(page);
  });

  test('cria um tema do zero e a página muda ao vivo', async ({ page }) => {
    const before = await readAppStyles(page);
    await openEditor(page);
    await expectChangeCount(page, 0);

    const after = await buildScratchTheme(page);

    expect(after.buttonBackground).toEqual([...SCRATCH_THEME.primary.rgb]);
    expect(after.buttonRadius).toBe(SCRATCH_THEME.buttonRadius.px);
    expect(after.inputRadius).toBe(SCRATCH_THEME.radius.px);
    expect(after.density).toBe(SCRATCH_THEME.density);
    expect(after.buttonBackground).not.toEqual(before.buttonBackground);
    expect(after.buttonRadius).not.toBe(before.buttonRadius);
    expect(after.inputRadius).not.toBe(before.inputRadius);
    expect(parseFloat(after.inputHeight)).toBeLessThan(parseFloat(before.inputHeight));
    await expect(editorPart(page, 'status')).toHaveAttribute('data-state', 'draft');
    expect(await readChangeCount(page)).toBeGreaterThanOrEqual(4);

    // The docked panel takes its width from the page instead of covering it.
    const panelBox = await editorPanel(page).boundingBox();
    const buttonBox = await page.getByTestId('demo-appearance-button').boundingBox();
    expect(panelBox).not.toBeNull();
    expect(buttonBox).not.toBeNull();
    expect((buttonBox?.x ?? 0) + (buttonBox?.width ?? 0)).toBeLessThanOrEqual(panelBox?.x ?? 0);
  });

  test('desfaz, refaz e descarta as alterações', async ({ page }) => {
    const before = await readAppStyles(page);
    await openEditor(page);
    const after = await buildScratchTheme(page);
    const count = await readChangeCount(page);
    const undo = editorPart(page, 'undo');
    const redo = editorPart(page, 'redo');

    // One step back: only the density, the last edit, returns.
    await undo.click();
    await expectAppStyles(page, { ...after, density: before.density, inputHeight: before.inputHeight });
    await redo.click();
    await expectAppStyles(page, after);
    await expectChangeCount(page, count);

    // All the way back and forward again.
    for (let step = 0; step < 4; step += 1) await undo.click();
    await expectAppStyles(page, before);
    await expectChangeCount(page, 0);
    await expect(undo).toBeDisabled();
    for (let step = 0; step < 4; step += 1) await redo.click();
    await expectAppStyles(page, after);
    await expectChangeCount(page, count);
    await expect(redo).toBeDisabled();

    // Ctrl+Z inside the panel, outside a text field.
    await undo.focus();
    await page.keyboard.press('Control+z');
    await expectAppStyles(page, { ...after, density: before.density, inputHeight: before.inputHeight });
    await page.keyboard.press('Control+y');
    await expectAppStyles(page, after);

    // "Descartar alterações" brings the theme of the app back; it is one more step, which undo reverts.
    await editorPart(page, 'reset').click();
    await expectAppStyles(page, before);
    await expect(editorPart(page, 'status')).toHaveAttribute('data-state', 'clean');
    await undo.click();
    await expectAppStyles(page, after);
    await expectChangeCount(page, count);
  });

  test('exporta em TypeScript e JSON, descarta o rascunho e reimporta o JSON', async ({ page }) => {
    const before = await readAppStyles(page);
    await openEditor(page);
    const after = await buildScratchTheme(page);
    const count = await readChangeCount(page);

    // The TypeScript file uses the export name the app gave in `enableThemeEditor({ themeExport })`.
    const source = await readExport(page, 'TypeScript');
    expect(source).toContain('export const demosTheme = defineSmzTheme({');
    expect(source).toContain(SCRATCH_THEME.primary.value);
    expect(source).toContain(SCRATCH_THEME.buttonRadius.value);
    expect(source).toContain('density: \'compact\'');

    const json = await readExport(page, 'JSON');
    const patch = JSON.parse(json) as { overrides: Record<string, unknown>; density?: string };
    // A colour edited in the "Tokens" tab belongs to the mode on screen; a dimension belongs to both.
    expect(patch.overrides[SCRATCH_THEME.primary.path]).toEqual({ light: SCRATCH_THEME.primary.value });
    expect(patch.overrides[SCRATCH_THEME.radius.path]).toBe(SCRATCH_THEME.radius.value);
    expect(patch.overrides[SCRATCH_THEME.buttonRadius.path]).toBe(SCRATCH_THEME.buttonRadius.value);
    expect(patch.density).toBe(SCRATCH_THEME.density);

    await selectEditorTab(page, 'save');
    await editorPart(page, 'save-discard').click();
    await expectAppStyles(page, before);
    await expectChangeCount(page, 0);
    expect(await page.evaluate((key) => window.localStorage.getItem(key), THEME_EDITOR_DRAFT_KEY)).toBeNull();

    const result = await importTheme(page, json);
    await expect(result).toHaveAttribute('data-state', 'success');
    await expectAppStyles(page, after);
    await expectChangeCount(page, count);
    expect(await readExport(page, 'JSON')).toBe(json);
  });

  test('o rascunho sobrevive a recarregar a página', async ({ page }) => {
    await openEditor(page);
    const after = await buildScratchTheme(page);
    const count = await readChangeCount(page);
    await expect.poll(() => page.evaluate((key) => window.localStorage.getItem(key), THEME_EDITOR_DRAFT_KEY)).not.toBeNull();

    await page.reload();
    await expect(page.getByTestId('demo-appearance-button')).toBeVisible();

    // Applied at startup, before the editor is opened.
    await expectAppStyles(page, after);
    await expect(editorPanel(page)).toHaveCount(0);

    await openEditor(page);
    await expect(editorPart(page, 'status')).toHaveAttribute('data-state', 'draft');
    await expectChangeCount(page, count);
    await expectAppStyles(page, after);
  });

  test('importação recusada não mexe no rascunho', async ({ page }) => {
    await openEditor(page);
    const after = await buildScratchTheme(page);
    const count = await readChangeCount(page);
    const json = await readExport(page, 'JSON');

    // A reference to a token that does not exist refuses the whole file, valid entries included.
    const refused = await importTheme(page, JSON.stringify({ overrides: { 'color.primary.default': '{nao.existe}', 'radius.control': '2px' } }));
    await expect(refused).toHaveAttribute('data-state', 'error');
    await expect(refused).toContainText('Nada foi alterado no rascunho.');
    await expectAppStyles(page, after);
    await expectChangeCount(page, count);

    const invalid = await importTheme(page, '{ isto não é um tema');
    await expect(invalid).toHaveAttribute('data-state', 'error');
    await expectAppStyles(page, after);
    await expectChangeCount(page, count);
    expect(await readExport(page, 'JSON')).toBe(json);
  });
});

test.describe('editor de tema sem File System Access API', () => {
  test('a aba Salvar mostra o comando smz-theme apply', async ({ page }) => {
    // The browser of the test has the API; the editor must behave as in one that does not.
    await page.addInitScript(() => {
      Object.defineProperty(window, 'showOpenFilePicker', { value: undefined, configurable: true, writable: true });
    });
    await openEditorHost(page);
    await openEditor(page);
    await buildScratchTheme(page);

    await selectEditorTab(page, 'save');
    await expect(editorPart(page, 'save-result')).toHaveAttribute('data-state', 'unsupported');
    await expect(editorPart(page, 'save-run')).toHaveCount(0);
    await expect(editorPart(page, 'save-command')).toHaveText('npx smz-theme apply tema.json projects/demos/src/app/app.theme.ts');

    // The file offered for download is the JSON the command reads, density included.
    const download = page.waitForEvent('download');
    await editorPart(page, 'save-download').click();
    const file = await download;
    expect(file.suggestedFilename()).toBe('tema.json');
    const stream = await file.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(chunk as Buffer);
    const patch = JSON.parse(Buffer.concat(chunks).toString('utf8')) as { overrides: Record<string, unknown>; density?: string };
    // A colour edited in the "Tokens" tab belongs to the mode on screen; a dimension belongs to both.
    expect(patch.overrides[SCRATCH_THEME.primary.path]).toEqual({ light: SCRATCH_THEME.primary.value });
    expect(patch.density).toBe(SCRATCH_THEME.density);
  });
});
