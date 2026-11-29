import { EnvironmentInjector, EnvironmentProviders, InjectionToken, Injector, inject, makeEnvironmentProviders, provideAppInitializer } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable, of } from 'rxjs';
import { GlobalInjector } from '../../../common/services/global-injector';
import { SmzEndUserThemeConfig, SmzEndUserThemeOptions } from './end-user-theme.models';

/** End-user theme configuration given by `provideSmzEndUserTheme`. Apps on `NgxSmzUiModule` use `SmzUiBuilder.enableEndUserTheme()` instead. */
export const SMZ_END_USER_THEME_CONFIG = new InjectionToken<SmzEndUserThemeConfig>('SMZ_END_USER_THEME_CONFIG');

/** Configuration in effect: the provided one, or the one of the `SmzUiBuilder`, or the feature turned off. Needs an injection context. */
export function smzResolveEndUserThemeConfig(): SmzEndUserThemeConfig {
  return inject(SMZ_END_USER_THEME_CONFIG, { optional: true }) ?? GlobalInjector.config?.endUserTheme ?? { enabled: false, tokens: [] };
}

/** Suffix of the `localStorage` key of the default store: `storageKey`, or the application name, or `app`. */
export function smzEndUserThemeStorageSuffix(config: SmzEndUserThemeConfig): string {
  return config.storageKey ?? GlobalInjector.config?.rbkUtils?.applicationName ?? 'app';
}

/** Tells, over time, whether the current user has any of the claims (login and logout change the answer). */
export type SmzEndUserThemeAccess = (claims: readonly string[]) => Observable<boolean>;

/**
 * How the `claim` option is checked. Default: the authorization selectors of `@ngx-smz/core`
 * (`hasAnyOfClaimAccess` over the NGXS store). Without a store or without the selectors, nobody has access.
 * An app with its own authorization provides another function.
 */
export const SMZ_END_USER_THEME_ACCESS = new InjectionToken<SmzEndUserThemeAccess>('SMZ_END_USER_THEME_ACCESS', {
  providedIn: 'root',
  factory: (): SmzEndUserThemeAccess => {
    const injector = inject(Injector);

    return (claims: readonly string[]): Observable<boolean> => {
      try {
        const selectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors as { hasAnyOfClaimAccess: (claims: string[]) => unknown };

        return injector.get(Store).select(selectors.hasAnyOfClaimAccess([...claims]) as never) as Observable<boolean>;
      }
      catch {
        return of(false);
      }
    };
  },
});

/**
 * Initializer that applies the stored preferences of the end user when the app starts. The service is loaded on
 * demand, so an app that does not enable the feature does not carry it. It does not hold the bootstrap.
 */
export function provideSmzEndUserThemeStartup(): EnvironmentProviders {
  return provideAppInitializer(() => {
    if (!smzResolveEndUserThemeConfig().enabled) return;
    const injector = inject(EnvironmentInjector);
    void import('./end-user-theme.service').then((module) => injector.get(module.SmzEndUserThemeService).start());
  });
}

/**
 * Turns the end-user theme on in an app that does not use `SmzUiBuilder`.
 *
 * ```ts
 * provideSmzEndUserTheme({ tokens: ['color.primary.default', 'mode', 'density', 'scale'], claim: 'CHANGE_APPEARANCE' })
 * ```
 *
 * Place `<smz-end-user-theme-panel />` where the user reaches it (a dialog opened from the profile menu).
 */
export function provideSmzEndUserTheme(options: SmzEndUserThemeOptions): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SMZ_END_USER_THEME_CONFIG, useValue: { ...options, enabled: true } satisfies SmzEndUserThemeConfig },
    provideSmzEndUserThemeStartup(),
  ]);
}
