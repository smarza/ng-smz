/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return -- generic array map/slice/join */
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { cloneDeep } from 'lodash-es';

@Pipe({
  name: 'describe',
  standalone: false
})

@Injectable()
export class DescribeAnyPipe implements PipeTransform {

  public transform(
    data: Record<string, unknown>[] | null | undefined,
    property: string,
    separator: 'comma' | 'newline' = 'comma',
    max: number | null = null,
    empty: string = '',
    showAllMessage: boolean = true,
    showExtraCount: boolean = true
  ): string {
    if (data == null || data.length === 0) {
      return empty;
    }

    if (max != null && data.length === max && showAllMessage) {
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
      const limitMessage = showExtraCount ? ` e mais ${data.length - limit}...` : ' (...)';
      return cloneDeep(data).slice(0, limit).map((x: Record<string, unknown>) => x[property]).join(separatorJoin) + limitMessage;
    }

    return data.map((x: Record<string, unknown>) => x[property]).join(separatorJoin);
  }

}
