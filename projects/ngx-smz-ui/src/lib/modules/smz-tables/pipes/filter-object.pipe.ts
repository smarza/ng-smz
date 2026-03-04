/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterObject',
  standalone: false
})

export class SmzFilterObjectPipe implements PipeTransform {
  transform(field: string): string {
    if (field == null) return '';

    const properties = field.split('.');

    if(properties.length === 1){
      // console.log(field);
      return field;
    }
    else {
      properties.pop();
      // console.log(properties.join('.'));
      return properties.join('.');
    }

  }

}
