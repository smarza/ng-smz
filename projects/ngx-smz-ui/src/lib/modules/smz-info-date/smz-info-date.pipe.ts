/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Pipe, PipeTransform } from '@angular/core';
import moment from 'moment';

// const moment = moment_;

@Pipe({
  name: 'smzInfoDate',
  standalone: false
})
export class SmzInfoDatePipe implements PipeTransform {
  public today = moment().format('YYYY-MM-DD');
  public transform(date: Date | string, newDaysCount = 0): any {

    if (date == null || date === '') return null;

    const input = new Date(date);
    const current = moment(input).format('YYYY-MM-DD');

    const isBetween = moment(current)
            .isBetween(
              moment().subtract(newDaysCount, 'days').format('YYYY-MM-DD'),
              moment().format('YYYY-MM-DD'),
              undefined,
              '[]'
            );

    const isPast = current < this.today;

    return { isPast, isBetween };
  }

}
