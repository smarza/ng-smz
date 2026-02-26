import { Injectable, signal } from '@angular/core';

export interface DemosTocItem {
  id: string;
  label: string;
}

@Injectable({ providedIn: 'root' })
export class DemosTocService {
  private readonly itemsSignal = signal<DemosTocItem[]>([]);
  private readonly activeIdSignal = signal<string | null>(null);

  public readonly items = this.itemsSignal.asReadonly();
  public readonly activeId = this.activeIdSignal.asReadonly();

  public setItems(items: DemosTocItem[]): void {
    this.itemsSignal.set(items);
  }

  public setActiveId(id: string | null): void {
    this.activeIdSignal.set(id);
  }

  public clear(): void {
    this.itemsSignal.set([]);
    this.activeIdSignal.set(null);
  }
}
