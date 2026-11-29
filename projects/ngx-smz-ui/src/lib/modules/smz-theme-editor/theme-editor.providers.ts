import { EnvironmentProviders, inject, makeEnvironmentProviders, provideAppInitializer } from '@angular/core';
import { SmzThemeEditorLauncher } from './theme-editor.launcher';
import { SmzThemeEditorConfig, SmzThemeEditorOptions } from './theme-editor.models';
import { SMZ_THEME_EDITOR_CONFIG } from './theme-editor.options';

/** Initializer that creates the launcher when the app starts, so a stored draft is applied before the editor is opened. */
export function provideSmzThemeEditorStartup(): EnvironmentProviders {
  return provideAppInitializer(() => {
    inject(SmzThemeEditorLauncher);
  });
}

/**
 * Turns the theme editor on in an app that does not use `SmzUiBuilder`.
 *
 * ```ts
 * bootstrapApplication(App, { providers: [provideSmzTheme(appTheme), provideSmzThemeEditor({ themeFile: 'src/app/app.theme.ts' })] });
 * ```
 *
 * The editor stays off in production builds unless `allowInProduction` is `true`. Its code is loaded on demand.
 */
export function provideSmzThemeEditor(options: SmzThemeEditorOptions = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SMZ_THEME_EDITOR_CONFIG, useValue: { ...options, enabled: true } satisfies SmzThemeEditorConfig },
    provideSmzThemeEditorStartup(),
  ]);
}
