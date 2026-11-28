/*
 * Public surface of the end-user theme (the reduced, claim-protected mode of the theme editor).
 *
 * The models and the providers are light and stay in the main bundle. The service is exported as a type only: it
 * is loaded on demand by `provideSmzEndUserThemeStartup`. The panel component is a value export, tree-shaken from
 * an app that never uses it.
 */
export * from './end-user-theme.models';
export { SMZ_END_USER_THEME_ACCESS, SMZ_END_USER_THEME_CONFIG, provideSmzEndUserTheme, provideSmzEndUserThemeStartup } from './end-user-theme.providers';
export type { SmzEndUserThemeAccess } from './end-user-theme.providers';
export { smzCreateLocalThemeStore, smzEndUserThemeStorageKey } from './end-user-theme.store';
export { SMZ_END_USER_THEME_COLORS, SmzEndUserThemePanelComponent } from './end-user-theme-panel.component';
export type { SmzEndUserThemeColorOption } from './end-user-theme-panel.component';
export type { SmzEndUserThemeService } from './end-user-theme.service';
