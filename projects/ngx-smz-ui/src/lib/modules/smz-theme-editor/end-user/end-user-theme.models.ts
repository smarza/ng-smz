import { SmzDensity, SmzThemeMode, SmzTokenOverride } from '@ngx-smz/ui-kit';

/** Settings an app can release to the end user besides tokens, written in `tokens` next to the token paths. */
export type SmzEndUserThemeSetting = 'mode' | 'density' | 'scale';

export const SMZ_END_USER_THEME_SETTINGS: readonly SmzEndUserThemeSetting[] = ['mode', 'density', 'scale'];

/** Version of the stored preferences. Preferences of another version are ignored, not migrated. */
export const SMZ_END_USER_THEME_VERSION = 1;

/** What one end user changed in the appearance of the app. Only released tokens and settings are ever kept. */
export interface SmzEndUserThemePreferences {
  version: number;
  /** Raw value by token path and by mode, in the shape of `SmzTheme.overrides`. */
  overrides: Record<string, SmzTokenOverride>;
  mode?: SmzThemeMode;
  density?: SmzDensity;
  /** Scale factor of the dimensions. */
  scale?: number;
}

/**
 * Where the preferences of the end user live. The default keeps them in `localStorage`; an app that wants them to
 * follow the user across devices implements this over its own API.
 * `load` resolves `null` when there is nothing stored. A rejected promise is treated as "nothing stored" on load
 * and is reported by the panel on save.
 */
export interface SmzThemeStore {
  load(): Promise<SmzEndUserThemePreferences | null>;
  save(preferences: SmzEndUserThemePreferences): Promise<void>;
  clear(): Promise<void>;
}

/** What happens to a value that leaves a text and background pair below WCAG AA: refuse it, or ask the user. */
export type SmzEndUserContrastPolicy = 'block' | 'confirm';

/** Options of `SmzUiBuilder.enableEndUserTheme()` and `provideSmzEndUserTheme()`. */
export interface SmzEndUserThemeOptions {
  /**
   * What the end user may change: token paths (`'color.primary.default'`) and the settings `'mode'`, `'density'`
   * and `'scale'`. Anything else is discarded, also when it comes from the store.
   */
  tokens: readonly string[];
  /** Claim (or claims, any of them) the user needs to see the panel and to have preferences applied. Without it, every user. */
  claim?: string | readonly string[];
  /** Where the preferences are kept. Default: `localStorage`. */
  store?: SmzThemeStore;
  /** Default: `confirm`. */
  contrastPolicy?: SmzEndUserContrastPolicy;
  /** Suffix of the `localStorage` key of the default store. Default: the application name, or `app`. */
  storageKey?: string;
}

/** End-user theme configuration in `NgxSmzUiConfig.endUserTheme`. */
export interface SmzEndUserThemeConfig extends SmzEndUserThemeOptions {
  enabled: boolean;
}

/** A text and background pair that a value would leave below WCAG AA. */
export interface SmzEndUserContrastFailure {
  /** Token path of the text colour. */
  foreground: string;
  /** Token path of the background colour. */
  background: string;
  mode: SmzThemeMode;
  ratio: number;
}

/** A value waiting for the decision of the user (or refused, under the `block` policy) because of contrast. */
export interface SmzEndUserThemePending {
  path: string;
  value: string;
  /** Modes the value would be set in. */
  modes: SmzThemeMode[];
  /** Colour of `value` in the mode of the worst pair, ready for a style binding. */
  color: string;
  /** Worst pair. */
  failure: SmzEndUserContrastFailure;
  /** Closest tone of the same colour that passes, or `null` when none was found. */
  fix: string | null;
  policy: SmzEndUserContrastPolicy;
}

export type SmzEndUserThemeResult =
  /** The value is applied and stored. */
  | { status: 'applied' }
  /** The token is not released to the end user, or the value is not valid for it. Nothing changed. */
  | { status: 'rejected'; message: string }
  /** The value breaks WCAG AA. Nothing changed: see `SmzEndUserThemeService.pending`. */
  | { status: 'contrast'; pending: SmzEndUserThemePending };
