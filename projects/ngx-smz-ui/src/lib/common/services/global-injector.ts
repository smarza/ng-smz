import { Injector } from '@angular/core';
import { Store } from '@ngxs/store';
import { NgxSmzUiConfig } from '../../ngx-smz-ui.config';

export class GlobalInjector {
  public static instance: Injector = null;
  private static configStore: NgxSmzUiConfig = null;

  public static get config(): NgxSmzUiConfig {
    return this.configStore;
  }

  public static set config(data: NgxSmzUiConfig) {
    GlobalInjector.configStore = data;
  }

  public static store: Store = null;

  public static get debugMode(): boolean {
    return this.configStore?.debugMode;
  }
}