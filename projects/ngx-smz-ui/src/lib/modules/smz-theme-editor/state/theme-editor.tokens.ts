import { InjectionToken, inject } from '@angular/core';
import { SmzThemeService } from '@ngx-smz/ui-kit';
import { SmzThemeEditorDraftStorage, smzCreateDraftStorage, smzThemeEditorDraftKey } from '../persistence/theme-editor-draft-storage';
import { smzResolveThemeEditorConfig, smzThemeEditorStorageSuffix } from '../theme-editor.options';
import type { SmzThemeEditorTarget } from './theme-editor.state';

/**
 * Where the editor reads and applies the theme. Default: the theme of the app (`SmzThemeService`).
 * Provide another target to edit a theme without touching the app (the gallery entry does it).
 */
export const SMZ_THEME_EDITOR_TARGET = new InjectionToken<SmzThemeEditorTarget>('SMZ_THEME_EDITOR_TARGET', {
  providedIn: 'root',
  factory: (): SmzThemeEditorTarget => {
    const theme = inject(SmzThemeService);

    return { theme: () => theme.theme(), setTheme: (value) => theme.setTheme(value) };
  },
});

/** Clock of the history entries. Default: the current date. A fixed clock keeps a capture deterministic (gallery). */
export const SMZ_THEME_EDITOR_CLOCK = new InjectionToken<() => Date>('SMZ_THEME_EDITOR_CLOCK', {
  providedIn: 'root',
  factory: (): (() => Date) => (): Date => new Date(),
});

/** Where the draft is kept between page loads. Default: `localStorage`. `null` keeps it in memory only. */
export const SMZ_THEME_EDITOR_DRAFT_STORAGE = new InjectionToken<SmzThemeEditorDraftStorage | null>('SMZ_THEME_EDITOR_DRAFT_STORAGE', {
  providedIn: 'root',
  factory: (): SmzThemeEditorDraftStorage => smzCreateDraftStorage(smzThemeEditorDraftKey(smzThemeEditorStorageSuffix(smzResolveThemeEditorConfig()))),
});
