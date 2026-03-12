import { ComponentRef, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InjectContentService {
  public ref: ComponentRef<unknown> | null = null;

  public setComponent(ref: ComponentRef<unknown>): void {
    this.ref = ref;
  }

  public deleteComponent(): void {
    this.ref = null;
  }

  public getComponent(): unknown {
    return this.ref?.instance;
  }
}
