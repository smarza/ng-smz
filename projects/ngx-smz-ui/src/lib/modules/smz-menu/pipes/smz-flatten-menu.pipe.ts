/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { Store } from '@ngxs/store';
import { cloneDeep } from 'lodash-es';
import { AuthenticationSelectors } from '../../../state/global/authentication/authentication.selectors';
import { SmzMenuItem } from '../models/smz-menu-item';
import { GlobalInjector } from '../../../common/services/global-injector';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Pipe({
  name: 'smzFlattenMenu',
  standalone: false
})

export class SmzFlattenMenuPipe implements PipeTransform {
  constructor(private store: Store) {}
  transform(menu: SmzMenuItem[], data: any): SmzMenuItem[] {

    if (menu == null || menu.length === 0) return null;

    const result: SmzUiMenuItem[] = [];
    this.loop(result, menu, data);

    return result;
  }

  private loop(result: SmzUiMenuItem[], items: SmzMenuItem[], data: any): void {

    items.forEach((item) => {
      const clonedItems = cloneDeep({ ...item, items: []});
      const itemResult = this.applyMenuState(clonedItems, data);

      if (itemResult != null){
        this.applyMenuTransforms(itemResult, data);

        if (item.items?.length > 0) {
          this.loop(result, item.items, data);
        }

        result.push(itemResult);

      }
    });
  }

  private applyMenuState(item: SmzMenuItem, data: any): SmzUiMenuItem {

    let items;

    if (item.conditional?.condition != null) {

      const condition = item.conditional.condition(item.dataMap != null ? item.dataMap(data) : data);
      Reflect.set(item, item.conditional.property ?? 'visible', condition);
      items = [];
    }

    if (item.hasClaimAccess != null) {

      const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;

      if (GlobalInjector.config.debugMode) {
        console.log(`Checking Access to Button '${item.label}' with claim '${item.hasClaimAccess}': `, this.store.selectSnapshot(validationSelectors.hasClaimAccess(item.hasClaimAccess)));
      }

      if (!this.store.selectSnapshot(validationSelectors.hasClaimAccess(item.hasClaimAccess))) {
        item.disabled = true;
      }

    }

    return { ...item, items };

  }

  private applyMenuTransforms(item: SmzMenuItem, data: any): void {

    if (item.transforms?.length > 0) {

      item.transforms.forEach(transform => {

        const results = transform(data);

        Reflect.ownKeys(results).forEach(property => {
          Reflect.set(item, property, Reflect.get(results, property));
        });
      });

    }

  }
}