import { signal, type WritableSignal } from '@angular/core';
import { type LoggingConfig as LoggingConfigCore, LoggingScope as LoggingScopeCore } from '@ngx-smz/core';
import { type LoggingConfig as LoggingConfigLayout, LoggingScope as LoggingScopeLayout } from '@ngx-smz/layout';

export const appLoggingCore: WritableSignal<LoggingConfigCore> = signal<LoggingConfigCore>({
  enabled: true,
  production: false,
  level: 'debug',
  restrictedScopes: [LoggingScopeCore.None]
});

export const appLoggingLayout: WritableSignal<LoggingConfigLayout> = signal<LoggingConfigLayout>({
  enabled: true,
  production: false,
  level: 'debug',
  restrictedScopes: [LoggingScopeLayout.NavigationService, LoggingScopeLayout.PageTitleService]
});
