import { ComponentRef, Injectable, NgZone } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InjectComponentService {
  public componentRefs: Map<string, ComponentRef<unknown>> = new Map<string, ComponentRef<unknown>>();

  constructor(private zone: NgZone) {
  }

  public setComponent(key: string, ref: ComponentRef<unknown>): void {
    this.componentRefs.set(key, ref);
  }

  public updateComponent(key: string, input: string, value: unknown): void {
    const component = this.componentRefs.get(key);

    if (component != null) {
      (component.instance as Record<string, unknown>)[input] = value;
    }
  }

  public deleteComponent(key: string): void {
    this.componentRefs.delete(key);
  }

  public getComponent(key: string): ComponentRef<unknown> | undefined {
    return this.componentRefs.get(key);
  }
}
