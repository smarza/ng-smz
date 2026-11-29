import { InjectionToken } from '@angular/core';
import type { SmzThemeFilePickerHost } from '../persistence/theme-editor-file-writer';

/*
 * Appearance shared by the workflow tabs (changes, history, presets, transfer, save). Complete literal classes, so
 * Tailwind finds them by scanning; only semantic utilities of the theme and structural utilities.
 */

/** Small uppercase heading of a block of a tab. Used on a heading element, which brings the weight. */
export const SMZ_TE_SECTION_CLASS = 'm-0 flex items-center justify-between gap-2 text-ui-xs uppercase tracking-wide text-ui-fg-muted';
/** Secondary explanation text. */
export const SMZ_TE_HINT_CLASS = 'm-0 text-ui-sm text-ui-fg-muted';
/** Block of code or of a command. */
export const SMZ_TE_CODE_CLASS = 'm-0 max-h-72 overflow-auto whitespace-pre rounded-control border border-ui-line bg-ui-surface-0 p-2 font-ui-mono text-ui-xs text-ui-fg';
/** Inline token path, file name or identifier. */
export const SMZ_TE_INLINE_CODE_CLASS = 'break-all font-ui-mono text-ui-xs';
/** Box shown when a tab has nothing to list yet. */
export const SMZ_TE_EMPTY_CLASS = 'flex flex-col items-center gap-2 rounded-control border border-dashed border-ui-line-strong px-3 py-6 text-center text-ui-sm text-ui-fg-muted';
/** Colour sample; the colour comes from a style binding with the resolved value of the token. */
export const SMZ_TE_SWATCH_CLASS = 'inline-block size-4 flex-none rounded-control border border-ui-line-strong';
/** Row of buttons. */
export const SMZ_TE_ACTIONS_CLASS = 'flex flex-wrap items-center gap-2';

/**
 * Where the "Salvar" tab looks for `showOpenFilePicker`. Default: the browser (`globalThis`).
 * A test or a gallery scene provides `{}` (browser without the File System Access API) or a fake picker.
 */
export const SMZ_THEME_EDITOR_FILE_HOST = new InjectionToken<SmzThemeFilePickerHost>('SMZ_THEME_EDITOR_FILE_HOST', {
  providedIn: 'root',
  factory: (): SmzThemeFilePickerHost => globalThis as SmzThemeFilePickerHost,
});

/** Copies a text to the clipboard. Resolves `false` when the browser refuses or has no clipboard API. Never rejects. */
export async function smzCopyText(text: string, clipboard: Pick<Clipboard, 'writeText'> | undefined = globalThis.navigator?.clipboard): Promise<boolean> {
  try {
    if (clipboard == null) return false;
    await clipboard.writeText(text);

    return true;
  }
  catch {
    return false;
  }
}

/** Hands a text to the user as a file download. Returns `false` where the document cannot do it. */
export function smzDownloadText(document: Document, fileName: string, text: string, type: string = 'text/plain'): boolean {
  const view = document.defaultView;
  if (view == null || typeof view.URL?.createObjectURL !== 'function') return false;
  const url = view.URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
  view.URL.revokeObjectURL(url);

  return true;
}
