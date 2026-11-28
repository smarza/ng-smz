import { Injectable, effect, inject, untracked } from '@angular/core';
import { SMZ_THEME_EDITOR_DEFAULT_THEME_FILE } from '../persistence/theme-editor-file-writer';
import { SmzThemeEditorConfig } from '../theme-editor.models';
import { smzResolveThemeEditorConfig } from '../theme-editor.options';
import { SmzThemeEditorState } from './theme-editor.state';
import { SMZ_THEME_EDITOR_CLOCK, SMZ_THEME_EDITOR_DRAFT_STORAGE, SMZ_THEME_EDITOR_TARGET } from './theme-editor.tokens';

/**
 * State of the theme editor as an Angular service: `SmzThemeEditorState` wired to the theme of the app and to
 * `localStorage`. The whole public API (signals and methods) is documented in `SmzThemeEditorState`.
 *
 * A theme applied to the app by someone else while the editor is loaded (a preset switcher, `setDensity`) is
 * picked up automatically: see `SmzThemeEditorState.syncTarget`.
 */
@Injectable({ providedIn: 'root' })
export class SmzThemeEditorService extends SmzThemeEditorState {
  /** Editor configuration of the app. */
  public readonly config: SmzThemeEditorConfig = smzResolveThemeEditorConfig();
  /** Path of the app theme file (`themeFile` option). */
  public readonly themeFile: string = this.config.themeFile ?? SMZ_THEME_EDITOR_DEFAULT_THEME_FILE;

  constructor() {
    super({ target: inject(SMZ_THEME_EDITOR_TARGET), storage: inject(SMZ_THEME_EDITOR_DRAFT_STORAGE), now: inject(SMZ_THEME_EDITOR_CLOCK) });
    const target = inject(SMZ_THEME_EDITOR_TARGET);
    effect(() => {
      const current = target.theme();
      untracked(() => this.syncTarget(current));
    });
  }
}
