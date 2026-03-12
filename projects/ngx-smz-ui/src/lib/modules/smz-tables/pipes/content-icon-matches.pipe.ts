/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { SmzIconContentMatch } from '../models/content-types';

@Pipe({
  name: 'contentIconMatches',
  standalone: false
})
export class SmzContentIconMatchesPipe implements PipeTransform {
  transform(options: SmzIconContentMatch[], value: any): SmzIconContentMatch {
    if (options == null || options.length === 0) return null;

    const match = options.find(x => x.value === value);

    if (match != null) {
      return match;
    }
    else {
      return null;
    }
  }
}