import { EnvironmentProviders, inject, InjectionToken, makeEnvironmentProviders, provideAppInitializer, signal } from '@angular/core';
import { SmzLayoutLogging, SmzLayoutLoggingConfigType } from './config';

/**
 * Configuração de log do `@ngx-smz/layout`. Opcional: sem {@link provideSmzLayoutLogging} vale o padrão, com o log
 * desligado, e a casca funciona do mesmo jeito.
 */
export const SMZ_LAYOUT_LOGGING_CONFIG = new InjectionToken<SmzLayoutLoggingConfigType>('SMZ_LAYOUT_LOGGING_CONFIG', {
  providedIn: 'root',
  factory: (): SmzLayoutLoggingConfigType => ({
    logging: signal({ enabled: false, production: false, level: 'debug', restrictedScopes: [] }),
  }),
});

/** Liga e ajusta o log do `@ngx-smz/layout` (opcional: sem ele o log fica desligado). */
export function provideSmzLayoutLogging(initializers: (() => SmzLayoutLoggingConfigType[])): EnvironmentProviders {
  const features = initializers();

  const providers = features?.map((feature) => ({
    provide: SMZ_LAYOUT_LOGGING_CONFIG,
    useValue: feature,
    multi: false
  }));

  const initializer = provideAppInitializer(() => {
    const SmzLayoutLoggingConfig = inject(SmzLayoutLogging);
    features?.forEach((feature) => SmzLayoutLoggingConfig.setConfig(feature));
    return;
  });

  return makeEnvironmentProviders([...providers, initializer]);
}
