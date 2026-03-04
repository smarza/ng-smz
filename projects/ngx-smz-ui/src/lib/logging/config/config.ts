/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable, signal, WritableSignal } from '@angular/core';
import { LoggingConfig } from '../logging-config';
export interface SmzCoreLoggingConfigType {
    logging: WritableSignal<LoggingConfig>;
}

@Injectable({ providedIn: 'root' })
export class SmzCoreLogging {
  logging = signal<LoggingConfig>({
    enabled: false,
    production: false,
    level: 'debug',
    restrictedScopes: []
  });

  setConfig(config: SmzCoreLoggingConfigType): void {
    const { logging } = config || {};

    if (logging) {
      this.logging = logging;
    }
  }
}
