/**
 * Key and raw access of the stored draft. Kept apart from the storage itself so the launcher (main bundle) can
 * check whether a draft exists without loading the editor.
 */

/** Version of the stored draft shape. A stored draft of another version is ignored, not migrated. */
export const SMZ_THEME_EDITOR_DRAFT_VERSION = 1;

/** `localStorage` key of the draft: `smz-theme-editor:draft:v1:<suffix>`. */
export function smzThemeEditorDraftKey(suffix: string = 'app'): string {
  return `smz-theme-editor:draft:v${SMZ_THEME_EDITOR_DRAFT_VERSION}:${suffix}`;
}

/** The part of `Storage` the editor uses. */
export type SmzThemeEditorStorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** `localStorage`, or `null` where reading the property throws (blocked site data, sandboxed frame) or it does not exist. */
export function smzSafeLocalStorage(): SmzThemeEditorStorageLike | null {
  try {
    return globalThis.localStorage ?? null;
  }
  catch {
    return null;
  }
}

/** `true` when something is stored under the draft key. Never throws. */
export function smzHasStoredThemeDraft(key: string, storage: SmzThemeEditorStorageLike | null = smzSafeLocalStorage()): boolean {
  try {
    return storage?.getItem(key) != null;
  }
  catch {
    return false;
  }
}
