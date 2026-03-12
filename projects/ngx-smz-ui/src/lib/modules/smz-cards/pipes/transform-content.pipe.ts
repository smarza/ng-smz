/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import { SmzCardsImageContent } from '../models/smz-cards-contents';
import cloneDeep from 'lodash-es/cloneDeep';

@Pipe({
  name: 'transformContent',
  standalone: false
})

export class SmzCardsTransformContentPipe implements PipeTransform {
  transform(content: SmzCardsImageContent<unknown>, data: any): SmzCardsImageContent<unknown> {
    return content.transform.callback != null ? content.transform.callback(data, cloneDeep(content)) : content;
  }

}
