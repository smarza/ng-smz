import { SmzDensity, SmzThemeMode, SmzTokenLayer, SmzTokenOverride } from '@ngx-smz/ui-kit';

/** Options of `SmzUiBuilder.enableThemeEditor()` and `provideSmzThemeEditor()`. */
export interface SmzThemeEditorOptions {
  /** Keeps the editor on in a production build. Default: `false` (the editor exists in development mode only). */
  allowInProduction?: boolean;
  /** Suffix of the draft key in `localStorage`. Default: the application name, or `app`. */
  storageKey?: string;
  /** Path of the app theme file, shown in the `smz-theme apply` command and in the header. Default: `src/app/app.theme.ts`. */
  themeFile?: string;
  /** Name of the constant exported by the generated theme file. Default: `appTheme`. */
  themeExport?: string;
  /** Applies the draft kept in `localStorage` again when the app starts. Default: `true`. */
  restoreDraft?: boolean;
}

/** Theme editor configuration in `NgxSmzUiConfig.themeEditor`. */
export interface SmzThemeEditorConfig extends SmzThemeEditorOptions {
  enabled: boolean;
}

/** Modes an edit applies to: one of the theme modes, or both. */
export type SmzThemeEditorScope = SmzThemeMode | 'both';

/**
 * Draft of the editor: what differs from the base theme (the theme of the app when the editor started).
 * `overrides` has the shape of `SmzTheme.overrides`: raw value (with `{…}` references) by token path and by mode.
 */
export interface SmzThemeEditorDraft {
  overrides: Record<string, SmzTokenOverride>;
  density?: SmzDensity;
  /** Scale factor of the dimensions (`base.scale` of the theme file). */
  scale?: number;
}

export type SmzThemeEditorIssueCode =
  | 'invalid-json'
  | 'invalid-shape'
  | 'unknown-token'
  | 'wrong-layer'
  | 'unknown-mode'
  | 'invalid-value-type'
  | 'invalid-value'
  | 'unknown-reference'
  | 'invalid-reference-layer'
  | 'self-reference'
  | 'unsupported'
  | 'theme-rejected';

/**
 * Problem found while validating a value, a draft or an imported file. Nothing in the editor throws for user input:
 * functions return the list of problems.
 * `error` refuses the input; `warning` discards only the item it cites and goes on with the rest.
 */
export interface SmzThemeEditorIssue {
  code: SmzThemeEditorIssueCode;
  severity: 'error' | 'warning';
  /** Token path, when the problem belongs to a token. */
  path?: string;
  mode?: SmzThemeMode;
  /** Message ready to show to the user, in Portuguese. */
  message: string;
}

/** A token changed against the base theme, in one mode. */
export interface SmzThemeEditorChange {
  path: string;
  layer: SmzTokenLayer;
  /** First segment of the path: the group (`color`, `radius`) or the component (`button`). */
  group: string;
  mode: SmzThemeMode;
  /** Raw value in the base theme. */
  before: string;
  /** Raw value in the draft. */
  after: string;
}

/** Everything the draft changes against the base theme. */
export interface SmzThemeEditorDiff {
  tokens: SmzThemeEditorChange[];
  density?: { before: SmzDensity; after: SmzDensity };
  scale?: { before: number; after: number };
}

/** A point of the session history: the whole draft after a confirmed edit. */
export interface SmzThemeEditorHistoryEntry {
  id: number;
  label: string;
  /** ISO date of the moment the entry was recorded. */
  at: string;
  draft: SmzThemeEditorDraft;
}

/** Draft status shown in the header: no changes, changes not written yet, or written to the theme file. */
export type SmzThemeEditorStatus = 'clean' | 'draft' | 'saved';

/** Tabs of the panel, in the order of the approved mockup. */
export type SmzThemeEditorTabId = 'tokens' | 'inspector' | 'palette' | 'contrast' | 'changes' | 'history' | 'presets' | 'transfer' | 'save';

/** One token edit, to apply several at once as a single history entry. */
export interface SmzThemeEditorTokenEdit {
  path: string;
  value: string;
  /** Default: `both`. Primitives always take both modes. */
  scope?: SmzThemeEditorScope;
}
