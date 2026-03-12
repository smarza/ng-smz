/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { Store } from '@ngxs/store';
import { SmzDropdownEditable, SmzEditableTypes } from '../models/editable-types';

@Pipe({
  name: 'editableSource',
  standalone: false
})

export class SmzEditableSourcePipe implements PipeTransform {
  constructor(private store: Store) {}
  transform(field: SmzEditableTypes): any[] {
    const data: SmzDropdownEditable = (field as SmzDropdownEditable);

    if (data.sourceType === 'selector') {
      return this.store.selectSnapshot(data.sourceData);
    }
    else {
      return data.sourceData ?? [];
    }

  }

}
