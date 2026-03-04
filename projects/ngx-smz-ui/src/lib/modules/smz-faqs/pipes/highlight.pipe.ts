/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { isEmpty } from '../../rbk-utils/utils/utils';


@Pipe({
  name: 'highlight',
  standalone: false
})

export class HighlightSearch implements PipeTransform {

  transform(value: any, keywords: string): any {
    if (!keywords || keywords === '') { return value; }

    const words = keywords.split(' ').map(x => x.toLowerCase());
    let result = value;

    for (const word of words.filter(x => !isEmpty(x) && x.length > 2)) {
      const re = new RegExp(word, 'gi'); // 'gi' for case insensitive and can use 'g' if you want the search to be case sensitive.
      result = result.replace(re, '<mark>$&</mark>');
    }

    return result;
  }
}