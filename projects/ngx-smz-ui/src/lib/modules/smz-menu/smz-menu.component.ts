/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { SmzMenuListComponent } from '@ngx-smz/ui-kit';
import { SmzMenuItem } from './models/smz-menu-item';
import { SmzMenuPipe } from './pipes/smz-menu.pipe';
import { GlobalInjector } from '../../common/services/global-injector';
import { Store } from '@ngxs/store';
import { executeSmzMenuItem } from './directives/menu-item-actions.directive';

@Component({
  selector: 'smz-menu',
  templateUrl: 'smz-menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class SmzMenuComponent {
  @Input() public items: SmzMenuItem[];
  @Input() public callback: (data: any) => SmzMenuItem[];
  @Input() public data: any;
  @Input() public buttonClass = '';
  @Input() public styleClass = '';
  @Input() public icon = 'fa-solid fa-bars';
  @Input() public behavior: 'overlay' | 'inline' = 'overlay';
  @Input() public testId: string | null = null;
  public menuItems: any[] = [];
  public toggle(event: any, actionMenu: SmzMenuListComponent): void {
    const items = this.callback != null ? this.callback(this.data) : this.items;
    const store = GlobalInjector.instance.get(Store);
    this.menuItems = this.bindActions(new SmzMenuPipe(store).transform(items, this.data), store);

    actionMenu.toggle(event);
  }

  /**
   * O `ui-menu` chama `command({ originalEvent, item })`; aqui cada item passa a executar a acao com o `data` da linha
   * (confirmacao, `dataMap`, `routerLink`/`queryParams`), como no modo inline.
   */
  private bindActions(items: any[] | null, store: Store): any[] | null {
    if (items == null) return items;
    return items.map((item) => {
      const hasAction = item.command != null || item.routerLink != null;
      const bound = { ...item, items: item.items ? this.bindActions(item.items, store) : item.items };
      if (hasAction) {
        const original = { ...item };
        bound.routerLink = undefined;
        bound.command = (event: any): void => executeSmzMenuItem(store, original, this.data, event?.originalEvent ?? event);
      }
      return bound;
    });
  }
}
