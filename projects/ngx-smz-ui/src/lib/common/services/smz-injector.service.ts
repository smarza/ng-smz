import { Injectable, Injector } from '@angular/core';
import { GlobalInjector } from './global-injector';

@Injectable({
  providedIn: 'root'
})
export class SmzInjectorService {
  public static setInjector(injector: Injector): void {
    GlobalInjector.instance = injector;
  }

  public static getInjector(): Injector {
    return GlobalInjector.instance;
  }
}
