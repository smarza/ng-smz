/*
 * Public surface of the theme editor in the main bundle of `@ngx-smz/core`.
 *
 * Only what an app needs to turn the editor on and to open it is exported as a value. The editor itself (state
 * service, panel, serialization, persistence) is reached through `SmzThemeEditorLauncher.load()`, which imports it
 * on demand: exporting any of it here as a value would put it in the main bundle of every app.
 */
export * from './theme-editor.models';
export { SMZ_THEME_EDITOR_CONFIG, smzThemeEditorEnabled } from './theme-editor.options';
export { provideSmzThemeEditor } from './theme-editor.providers';
export { SmzThemeEditorLauncher } from './theme-editor.launcher';
export { SmzThemeEditorButtonComponent } from './theme-editor-button.component';
export type { SmzThemeEditorService } from './state/theme-editor.service';
export type { SmzThemeEditorState, SmzThemeEditorStateDeps, SmzThemeEditorTarget } from './state/theme-editor.state';
