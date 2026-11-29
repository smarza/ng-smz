import { SmzThemeEditorStorageLike, smzSafeLocalStorage } from '../persistence/theme-editor-draft-key';
import { SMZ_END_USER_THEME_VERSION, SmzEndUserThemePreferences, SmzThemeStore } from './end-user-theme.models';

/** `localStorage` key of the end-user preferences: `smz-theme:user:v1:<suffix>`. */
export function smzEndUserThemeStorageKey(suffix: string = 'app'): string {
  return `smz-theme:user:v${SMZ_END_USER_THEME_VERSION}:${suffix}`;
}

/**
 * `SmzThemeStore` over `localStorage` (or any `Storage`-like object): the preferences belong to the browser, not
 * to the account. Tolerates a missing or blocked storage and a corrupt value: `load` resolves `null`.
 * `save` rejects when the storage refuses the write (full quota), so the panel can tell the user.
 */
export function smzCreateLocalThemeStore(key: string = smzEndUserThemeStorageKey(), storage: SmzThemeEditorStorageLike | null = smzSafeLocalStorage()): SmzThemeStore {
  return {
    load: (): Promise<SmzEndUserThemePreferences | null> => {
      try {
        const text = storage?.getItem(key);
        const value: unknown = text == null ? null : JSON.parse(text);

        return Promise.resolve(value != null && typeof value === 'object' ? (value as SmzEndUserThemePreferences) : null);
      }
      catch {
        return Promise.resolve(null);
      }
    },
    save: (preferences: SmzEndUserThemePreferences): Promise<void> => {
      try {
        if (storage == null) return Promise.reject(new Error('localStorage is not available'));
        storage.setItem(key, JSON.stringify(preferences));

        return Promise.resolve();
      }
      catch (error) {
        return Promise.reject(error instanceof Error ? error : new Error(String(error)));
      }
    },
    clear: (): Promise<void> => {
      try {
        storage?.removeItem(key);
      }
      catch {
        // Blocked storage: there is nothing to clear.
      }

      return Promise.resolve();
    },
  };
}
