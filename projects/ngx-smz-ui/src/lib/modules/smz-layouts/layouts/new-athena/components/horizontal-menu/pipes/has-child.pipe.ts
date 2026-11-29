/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Pipe({
  name: 'hasChild',
  standalone: false
})

@Injectable()
export class HasChildPipe implements PipeTransform {
  constructor() {

  }
  public transform(item: SmzUiMenuItem): boolean {
    if (item.items == null || item.items.length === 0) return false;

    return true;
  }

}
