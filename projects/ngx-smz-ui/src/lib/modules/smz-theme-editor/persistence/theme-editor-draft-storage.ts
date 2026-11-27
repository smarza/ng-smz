import { SmzThemeEditorDraft } from '../theme-editor.models';
import { smzCloneDraft, smzDraftIsEmpty } from '../serialization/theme-editor-draft';
import { smzImportTheme } from '../serialization/theme-editor-import';
import { SMZ_THEME_EDITOR_DRAFT_VERSION, SmzThemeEditorStorageLike, smzSafeLocalStorage } from './theme-editor-draft-key';

export * from './theme-editor-draft-key';

/** What the editor keeps between page loads. */
export interface SmzThemeEditorStoredDraft {
  version: number;
  /** ISO date of the last write. */
  savedAt: string;
  draft: SmzThemeEditorDraft;
  /** `true` when this draft was already written to the theme file (header shows "salvo"). */
  saved: boolean;
}

export interface SmzThemeEditorDraftStorage {
  readonly key: string;
  /** Stored draft, or `null` when there is none or it cannot be read. Never throws. */
  read(): SmzThemeEditorStoredDraft | null;
  /** Stores the draft (an empty draft clears the key). Returns `false` when the storage refused the write. */
  write(draft: SmzThemeEditorDraft, saved?: boolean): boolean;
  clear(): void;
}

/**
 * Draft storage over `localStorage` (or any `Storage`-like object). Tolerates a missing or blocked storage, a full
 * quota and a corrupt or outdated value: reads come back `null`, writes come back `false`.
 * A stored token that left the catalog is dropped on read.
 */
export function smzCreateDraftStorage(
  key: string,
  storage: SmzThemeEditorStorageLike | null = smzSafeLocalStorage(),
  now: () => Date = () => new Date(),
): SmzThemeEditorDraftStorage {
  const clear = (): void => {
    try {
      storage?.removeItem(key);
    }
    catch {
      // Blocked storage: there is nothing to clear.
    }
  };

  return {
    key,
    read: (): SmzThemeEditorStoredDraft | null => {
      try {
        const text = storage?.getItem(key);
        if (text == null) return null;
        const stored = JSON.parse(text) as Partial<SmzThemeEditorStoredDraft> | null;
        if (stored == null || typeof stored !== 'object' || stored.version !== SMZ_THEME_EDITOR_DRAFT_VERSION || stored.draft == null) return null;
        const { density, scale } = stored.draft;
        const imported = smzImportTheme({ overrides: stored.draft.overrides ?? {}, density, base: { scale } }, 'apply');
        if (imported.blocked || smzDraftIsEmpty(imported.draft)) return null;

        return { version: SMZ_THEME_EDITOR_DRAFT_VERSION, savedAt: typeof stored.savedAt === 'string' ? stored.savedAt : '', draft: imported.draft, saved: stored.saved === true };
      }
      catch {
        return null;
      }
    },
    write: (draft: SmzThemeEditorDraft, saved: boolean = false): boolean => {
      if (storage == null) return false;
      if (smzDraftIsEmpty(draft)) {
        clear();

        return true;
      }
      try {
        const stored: SmzThemeEditorStoredDraft = { version: SMZ_THEME_EDITOR_DRAFT_VERSION, savedAt: now().toISOString(), draft: smzCloneDraft(draft), saved };
        storage.setItem(key, JSON.stringify(stored));

        return true;
      }
      catch {
        return false;
      }
    },
    clear,
  };
}
