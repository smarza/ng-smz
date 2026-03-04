/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { deepClone, isEmpty } from '../../rbk-utils/utils/utils';
import { FaqDetails } from '../models/faqs';

@Pipe({
  name: 'searchFaqs',
  standalone: false
})

@Injectable()
export class SearchFaqsPipe implements PipeTransform {
  constructor() {

  }
  public transform(items: FaqDetails[], keywords: string): any {
    // console.log('searchFaqs');
    // console.log('items', items);

    if (isEmpty(keywords)) return deepClone(items);

    const words = keywords.split(' ').map(x => x.toLowerCase());

    let filtered = deepClone(items);

    for (const word of words.filter(x => !isEmpty(x) && x.length > 2)) {
      filtered = filtered.filter(x =>
        x.question.toLowerCase().includes(word) ||
                x.answer.toLowerCase().includes(word)
      );
    }

    if (filtered.length === 1) {
      filtered[0] = { ...filtered[0], metadata: { selected: true } } as any;
    }

    // console.log('filtered', deepClone(filtered));
    return filtered;
  }

}
