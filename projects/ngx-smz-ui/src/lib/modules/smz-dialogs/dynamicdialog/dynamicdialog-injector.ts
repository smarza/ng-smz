import { Injector, Type, InjectionToken } from '@angular/core';

export class DynamicDialogInjector implements Injector {

  constructor(
    private readonly parentInjector: Injector,
    private readonly additionalTokens: WeakMap<object, unknown>
  ) { }

  public get<T>(token: Type<T> | InjectionToken<T>, notFoundValue?: T, flags?: InjectionToken<T>): T;
  public get(token: unknown, notFoundValue?: unknown): unknown;
  public get(token: unknown, notFoundValue?: unknown, flags?: unknown): unknown {
    void flags;
    const value = this.additionalTokens.get(token as object);

    if (value !== undefined) {
      return value;
    }

    return this.parentInjector.get(token as Type<unknown>, notFoundValue);
  }
}
