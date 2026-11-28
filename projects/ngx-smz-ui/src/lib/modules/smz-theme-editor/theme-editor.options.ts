import { InjectionToken, inject, isDevMode } from '@angular/core';
import { GlobalInjector } from '../../common/services/global-injector';
import { SmzThemeEditorConfig } from './theme-editor.models';

/** Theme editor configuration given by `provideSmzThemeEditor`. Apps on `NgxSmzUiModule` use `SmzUiBuilder.enableThemeEditor()` instead. */
export const SMZ_THEME_EDITOR_CONFIG = new InjectionToken<SmzThemeEditorConfig>('SMZ_THEME_EDITOR_CONFIG');

/** Configuration in effect: the provided one, or the one of the `SmzUiBuilder`, or the editor turned off. Needs an injection context. */
export function smzResolveThemeEditorConfig(): SmzThemeEditorConfig {
  return inject(SMZ_THEME_EDITOR_CONFIG, { optional: true }) ?? GlobalInjector.config?.themeEditor ?? { enabled: false };
}

/** The editor exists in development builds only, unless the app forces it with `allowInProduction`. */
export function smzThemeEditorEnabled(config: SmzThemeEditorConfig, devMode: boolean = isDevMode()): boolean {
  return config.enabled && (devMode || config.allowInProduction === true);
}

/** Suffix of the draft key in `localStorage`: `storageKey`, or the application name, or `app`. */
export function smzThemeEditorStorageSuffix(config: SmzThemeEditorConfig): string {
  return config.storageKey ?? GlobalInjector.config?.rbkUtils?.applicationName ?? 'app';
}
