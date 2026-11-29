/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { Directive, EventEmitter, HostListener, inject, Input, Output } from '@angular/core';
import { Navigate } from '@ngxs/router-plugin';
import { Store } from '@ngxs/store';
import { ConfirmableFunction, CriticalConfirmableFunction } from '../../smz-dialogs/decorators/confirmable.decorator';
import { SmzMenuItem } from '../models/smz-menu-item';

@Directive({
  selector: '[smzMenuItemAction]',
  standalone: false
})
export class SmzMenuItemActionsDirective {
  private readonly store = inject(Store);
    @Input() public item: SmzMenuItem;
    @Input() public data: any;
    @Output() public collapse: EventEmitter<void> = new EventEmitter<void>();

    @HostListener('click', ['$event'])
    public onClick(event: any): void {
      executeSmzMenuItem(this.store, this.item, this.data, event);
    }
}

/**
 * Executa um item de menu com o `data` da linha: respeita `disabled`, `confirmable`, `dataMap`, `command` e `routerLink`/`queryParams`.
 * Compartilhado entre o modo inline (`smzMenuItemAction`) e o modo overlay (`smz-menu`).
 */
export function executeSmzMenuItem(store: Store, item: SmzMenuItem, data: any, event: any): void {
  if (item.disabled) { return; }

  const resolve = (): void => {
    if (item.command != null) {
      item.command(item.dataMap != null ? item.dataMap(data) : data);
    }
    else if (item.routerLink != null) {
      store.dispatch(new Navigate(item.queryParams != null ? [item.routerLink[0], item.queryParams] : item.routerLink));
    }
    else {
      console.error('Nether command nor routerLink was set on the item. Please review the menu item model', event, item);
    }
  };

  if (item.confirmable?.isCritical) {
    CriticalConfirmableFunction(item.confirmable.title, item.confirmable.message, resolve);
  }
  else if (item.confirmable != null && item.confirmable.isCritical === false) {
    ConfirmableFunction(item.confirmable.title, item.confirmable.message, resolve);
  }
  else {
    resolve();
  }
}
