/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return -- cloneDeep/slice/map/join */
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { cloneDeep } from 'lodash-es';

@Pipe({
  name: 'describeArray',
  standalone: false
})

@Injectable()
export class DescribeArrayPipe implements PipeTransform {

  public transform(
    data: string[] | null | undefined,
    separator: 'comma' | 'newline' = 'comma',
    max: number | null = null,
    empty: string = ''
  ): string {
    if (data == null || data.length === 0) {
      return empty;
    }

    if (max != null && data.length === max) {
      return 'Todos';
    }

    const limit = max ?? 3;
    let separatorJoin = ', ';

    switch (separator) {
    case 'comma':
      separatorJoin = ', ';
      break;
    case 'newline':
      separatorJoin = '\n';
      break;
    default:
      break;
    }
    if (data.length > limit) {
      return cloneDeep(data).slice(0, limit).map((x: string) => x).join(separatorJoin) + ` e mais ${data.length - limit}...`;
    }

    return data.map((x: string) => x).join(separatorJoin);
  }

}
