import { Locator, Page, expect } from '@playwright/test';
import { parseCssColor } from './color';
import { seedThemeMode } from './theme';

/** Page of the demos used as the app under the editor: a primary button and a text field with known test ids. */
export const THEME_EDITOR_HOST_ROUTE = '/appearance';

/** `localStorage` key of the editor draft in the demos (`enableThemeEditor({ storageKey: 'demos' })`). */
export const THEME_EDITOR_DRAFT_KEY = 'smz-theme-editor:draft:v1:demos';

/** `localStorage` key of the end-user preferences in the demos (`enableEndUserTheme({ storageKey: 'demos' })`). */
export const END_USER_THEME_KEY = 'smz-theme:user:v1:demos';

/** Computed styles of the sample controls of the host page: what the theme in effect looks like. */
export interface AppStyles {
  /** Button background as `[r, g, b]`. */
  buttonBackground: number[];
  buttonRadius: string;
  inputRadius: string;
  inputHeight: string;
  /** `data-smz-density` of `<html>` (`null` for the normal density). */
  density: string | null;
}

export async function readAppStyles(page: Page): Promise<AppStyles> {
  const raw = await page.evaluate(() => {
    const button = document.querySelector<HTMLElement>('[data-testid="demo-appearance-button"]');
    const input = document.querySelector<HTMLElement>('[data-testid="demo-appearance-input"]');
    if (button == null || input == null) throw new Error('sample controls of /appearance not found');
    const buttonStyle = getComputedStyle(button);
    const inputStyle = getComputedStyle(input);

    return {
      buttonBackground: buttonStyle.backgroundColor,
      buttonRadius: buttonStyle.borderTopLeftRadius,
      inputRadius: inputStyle.borderTopLeftRadius,
      inputHeight: inputStyle.height,
      density: document.documentElement.getAttribute('data-smz-density'),
    };
  });

  return { ...raw, buttonBackground: parseCssColor(raw.buttonBackground).slice(0, 3) };
}

/** Waits until the sample controls show the given styles (colours and sizes have a transition). */
export async function expectAppStyles(page: Page, expected: AppStyles): Promise<void> {
  await expect.poll(() => readAppStyles(page)).toEqual(expected);
}

/** Opens the host page in light mode, with the sample controls on screen. */
export async function openEditorHost(page: Page): Promise<void> {
  await seedThemeMode(page, 'light');
  await page.goto(THEME_EDITOR_HOST_ROUTE);
  await expect(page.getByTestId('demo-appearance-button')).toBeVisible();
}

export const editorPanel = (page: Page): Locator => page.locator('smz-theme-editor-panel');

export const editorPart = (page: Page, part: string): Locator => editorPanel(page).locator(`[data-smz-part="${part}"]`);

/** Opens the editor the way a developer does in the demos: the theme popover of the header, then "Editor de tema". */
export async function openEditor(page: Page): Promise<void> {
  await page.getByTestId('theme-panel-toggle').click();
  await page.getByTestId('theme-editor-toggle').click();
  await expect(editorPanel(page)).toHaveAttribute('data-state', 'open');
  await expect(editorPart(page, 'toolbar')).toBeVisible();
}

export async function selectEditorTab(page: Page, tab: string): Promise<void> {
  await editorPanel(page).locator(`ui-tab[data-tab="${tab}"]`).click();
  await expect(editorPanel(page).locator(`[data-smz-part="body"][data-tab="${tab}"]`)).toBeVisible();
}

/** Finds a token by its path in the "Tokens" tab, opens its control and types a raw value (confirmed with Enter). */
export async function setTokenValue(page: Page, path: string, value: string): Promise<void> {
  await selectEditorTab(page, 'tokens');
  await editorPanel(page).getByRole('searchbox', { name: 'Buscar tokens' }).fill(path);
  const row = editorPanel(page).locator(`[data-smz-part="token-row"][data-token="${path}"]`);
  const control = editorPanel(page).locator(`[data-smz-part="token-editor"][data-token="${path}"]`);
  await row.locator('[data-smz-part="token-row-main"]').click();
  await expect(control).toBeVisible();
  const field = control.locator('[data-smz-part="token-control"] [data-smz-part="text-field"] input').first();
  await field.fill(value);
  await field.press('Enter');
  await expect(row.locator('[data-smz-part="token-changed"]')).toBeVisible();
}

export async function setDensity(page: Page, label: 'Compacta' | 'Normal' | 'Confortável'): Promise<void> {
  await editorPart(page, 'toolbar-density').getByText(label, { exact: true }).click();
}

/** Number of changes of the draft, as the header shows it (`rascunho não salvo · N`); `0` when there is none. */
export async function readChangeCount(page: Page): Promise<number> {
  const status = editorPart(page, 'status');
  if ((await status.getAttribute('data-state')) === 'clean') return 0;
  const match = /(\d+)\s*$/.exec((await status.innerText()).trim());
  if (match == null) throw new Error(`change count not found in "${await status.innerText()}"`);

  return Number(match[1]);
}

export async function expectChangeCount(page: Page, count: number): Promise<void> {
  await expect.poll(() => readChangeCount(page)).toBe(count);
}

/** How the export of each format starts: tells that the code block already shows the format asked for. */
const EXPORT_START = { TypeScript: /^import /, JSON: /^\{\s*"/ } as const;

/** Text of the export of the "Importar e exportar" tab in the given format. */
export async function readExport(page: Page, format: keyof typeof EXPORT_START): Promise<string> {
  await selectEditorTab(page, 'transfer');
  // The format switch is the only select button of the tab.
  await editorPart(page, 'body').locator('ui-select-button').getByText(format, { exact: true }).click();
  const code = editorPart(page, 'export-code');
  await expect(code).toHaveText(EXPORT_START[format]);

  return (await code.textContent()) ?? '';
}

/** Pastes a theme in the import box and runs the import; returns the result message. */
export async function importTheme(page: Page, text: string): Promise<Locator> {
  await selectEditorTab(page, 'transfer');
  await editorPart(page, 'import-text').fill(text);
  await editorPart(page, 'import-run').click();
  const result = editorPart(page, 'import-result');
  await expect(result).toBeVisible();

  return result;
}

/** The four edits of a theme made from scratch: a semantic colour, a radius, a component token and the density. */
export const SCRATCH_THEME = {
  primary: { path: 'color.primary.default', value: '#aa0044', rgb: [170, 0, 68] },
  radius: { path: 'radius.control', value: '0.75rem', px: '12px' },
  buttonRadius: { path: 'button.radius', value: '1.25rem', px: '20px' },
  density: 'compact',
} as const;

/** Makes the four edits of `SCRATCH_THEME` through the panel and returns the styles of the app after them. */
export async function buildScratchTheme(page: Page): Promise<AppStyles> {
  await setTokenValue(page, SCRATCH_THEME.primary.path, SCRATCH_THEME.primary.value);
  await setTokenValue(page, SCRATCH_THEME.radius.path, SCRATCH_THEME.radius.value);
  await setTokenValue(page, SCRATCH_THEME.buttonRadius.path, SCRATCH_THEME.buttonRadius.value);
  await setDensity(page, 'Compacta');
  await expect.poll(async () => (await readAppStyles(page)).density).toBe(SCRATCH_THEME.density);

  return readAppStyles(page);
}
