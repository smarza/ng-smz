import { Injector } from '@angular/core';
import { NgSmzUtilsConfig } from '../initialization/smz-utils.config';

export class GlobalInjector {
  public static instance: Injector;
  public static _config: NgSmzUtilsConfig = new NgSmzUtilsConfig();

  static get config(): NgSmzUtilsConfig {
    return this._config;
  }

  static set config(data: NgSmzUtilsConfig) {
    GlobalInjector._config = data;
  }

  static get debugMode(): boolean {
    return this._config?.debugMode || false;
  }
}