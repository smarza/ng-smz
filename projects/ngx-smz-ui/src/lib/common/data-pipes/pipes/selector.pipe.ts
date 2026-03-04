import { Pipe, PipeTransform } from '@angular/core';
import { Store } from '@ngxs/store';

@Pipe({
  name: 'select$',
  standalone: false
})

export class SelectorPipe implements PipeTransform {
  constructor(private store: Store) {}
  public transform(selectorFunction: (...args: unknown[]) => unknown, ...args: unknown[]): ReturnType<Store['select']> {
    return this.store.select(selectorFunction(...args) as never);
  }
}