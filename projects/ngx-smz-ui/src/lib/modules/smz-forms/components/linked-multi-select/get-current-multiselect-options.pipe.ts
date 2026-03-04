/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len, @typescript-eslint/explicit-member-accessibility, no-underscore-dangle */
import { Pipe, PipeTransform } from '@angular/core';
import { SmzLinkedMultiSelectControl } from '../../models/control-types';
import { CONTROL_FUNCTIONS } from '../../models/control-type-functions';

@Pipe({
  name: 'GetCurrentMultiselectOptions',
  standalone: false
})

export class GetCurrentMultiselectOptionsPipe implements PipeTransform {
  transform(value: any[], input: SmzLinkedMultiSelectControl<any>): any {
    input.currentOptions = value;

    setTimeout(() => {
      CONTROL_FUNCTIONS[input.type].applyDefaultValue(input._inputFormControl, input);
    }, 0);

    return value;

  }
}