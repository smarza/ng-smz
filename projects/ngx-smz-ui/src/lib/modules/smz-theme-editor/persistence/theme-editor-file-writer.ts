import { SmzThemeEditorDraft, SmzThemeEditorIssue } from '../theme-editor.models';
import { smzExportThemeJson } from '../serialization/theme-editor-export';
import { smzApplyDraftToThemeSource } from '../serialization/theme-editor-source';

/** Default path of the app theme file, shown in the CLI command. */
export const SMZ_THEME_EDITOR_DEFAULT_THEME_FILE = 'src/app/app.theme.ts';
/** Default name of the JSON the user downloads to run `smz-theme apply`. */
export const SMZ_THEME_EDITOR_PATCH_FILE = 'tema.json';

/** The slice of the File System Access API the editor uses (not in every TypeScript DOM lib, nor in every browser). */
export interface SmzThemeFileHandle {
  readonly name: string;
  getFile(): Promise<{ text(): Promise<string> }>;
  createWritable(): Promise<{ write(data: string): Promise<void>; close(): Promise<void> }>;
}

export interface SmzThemeFilePickerHost {
  showOpenFilePicker?: (options?: unknown) => Promise<SmzThemeFileHandle[]>;
}

/** What the user needs to save without the File System Access API: download `json` as `jsonFileName` and run `command`. */
export interface SmzThemeEditorCliFallback {
  command: string;
  json: string;
  jsonFileName: string;
}

export type SmzThemeEditorSaveResult =
  /** The theme file was rewritten. Keep `handle` to save again without asking for the file. */
  | { status: 'written'; fileName: string; handle: SmzThemeFileHandle }
  /** The user closed the file picker. */
  | { status: 'cancelled' }
  /** The browser or the user denied reading or writing the file. Nothing was changed. */
  | { status: 'denied'; fallback: SmzThemeEditorCliFallback }
  /** The browser has no File System Access API. */
  | { status: 'unsupported'; fallback: SmzThemeEditorCliFallback }
  /** The chosen file cannot be rewritten by the editor (see `smzApplyDraftToThemeSource`). Nothing was changed. */
  | { status: 'refused'; fileName: string; issues: SmzThemeEditorIssue[]; fallback: SmzThemeEditorCliFallback }
  /** Any other failure while reading or writing. */
  | { status: 'failed'; message: string; fallback: SmzThemeEditorCliFallback };

export interface SmzThemeEditorSaveRequest {
  draft: SmzThemeEditorDraft;
  /** Path of the app theme file, for the CLI command. Default: `src/app/app.theme.ts`. */
  themeFile?: string;
  /** Handle of a previous save: skips the file picker. */
  handle?: SmzThemeFileHandle;
  /** Where `showOpenFilePicker` lives. Default: `globalThis` (tests pass a fake). */
  host?: SmzThemeFilePickerHost;
}

/** `true` when the browser can open a file for writing (Chromium, in a secure context). */
export function smzThemeFileAccessSupported(host: SmzThemeFilePickerHost = globalThis as SmzThemeFilePickerHost): boolean {
  return typeof host?.showOpenFilePicker === 'function';
}

const shellQuote = (path: string): string => (/^[\w./\\:@-]+$/.test(path) ? path : `"${path.replace(/"/g, '\\"')}"`);

/** `npx smz-theme apply tema.json src/app/app.theme.ts` */
export function smzThemeApplyCommand(themeFile: string = SMZ_THEME_EDITOR_DEFAULT_THEME_FILE, jsonFile: string = SMZ_THEME_EDITOR_PATCH_FILE): string {
  return `npx smz-theme apply ${shellQuote(jsonFile)} ${shellQuote(themeFile)}`;
}

/** The CLI path for a draft: the JSON in the `smz-theme apply` format and the command that applies it. */
export function smzThemeEditorCliFallback(draft: SmzThemeEditorDraft, themeFile?: string): SmzThemeEditorCliFallback {
  return { command: smzThemeApplyCommand(themeFile), json: smzExportThemeJson(draft), jsonFileName: SMZ_THEME_EDITOR_PATCH_FILE };
}

const errorName = (error: unknown): string => (error != null && typeof error === 'object' && 'name' in error ? String((error as { name: unknown }).name) : '');

/**
 * Writes the draft into the app theme file through the File System Access API: asks for the file (unless a handle
 * is given), reads it, applies the draft to its `defineSmzTheme({ … })` object and writes it back.
 * Never throws: every outcome is a status, and every status but `written` and `cancelled` carries the CLI fallback.
 */
export async function smzSaveThemeDraft(request: SmzThemeEditorSaveRequest): Promise<SmzThemeEditorSaveResult> {
  const host = request.host ?? (globalThis as SmzThemeFilePickerHost);
  const fallback = smzThemeEditorCliFallback(request.draft, request.themeFile);
  if (request.handle == null && !smzThemeFileAccessSupported(host)) return { status: 'unsupported', fallback };
  try {
    const handle = request.handle ?? (await (host.showOpenFilePicker as NonNullable<SmzThemeFilePickerHost['showOpenFilePicker']>)({
      multiple: false,
      types: [{ description: 'Arquivo de tema', accept: { 'text/typescript': ['.ts', '.mts', '.js', '.mjs'] } }],
    }))[0];
    if (handle == null) return { status: 'cancelled' };
    const applied = smzApplyDraftToThemeSource(await (await handle.getFile()).text(), request.draft);
    if ('issues' in applied) return { status: 'refused', fileName: handle.name, issues: applied.issues, fallback };
    const writable = await handle.createWritable();
    await writable.write(applied.source);
    await writable.close();

    return { status: 'written', fileName: handle.name, handle };
  }
  catch (error) {
    const name = errorName(error);
    if (name === 'AbortError') return { status: 'cancelled' };
    if (name === 'NotAllowedError' || name === 'SecurityError') return { status: 'denied', fallback };

    return { status: 'failed', message: error instanceof Error ? error.message : String(error), fallback };
  }
}
