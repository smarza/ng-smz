/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { SmzContentType } from '../models/content-types';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

@Pipe({
  name: 'tableContent',
  standalone: false
})

export class SmzTableContentPipe implements PipeTransform {
  transform(data: any, field: string, columnType: SmzContentType): { result: string } {
    if (data == null) return { result: '' };

    if (columnType === SmzContentType.DATA_TRANSFORM) {
      return {
        result: Reflect.get(data, `_dom_${field}`)
      };
    }

    return {
      result: SmzObjectUtils.resolveFieldData(data, field)
    };
  }

}
