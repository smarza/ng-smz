import { Pipe, PipeTransform, NgModule } from '@angular/core';
import { getProperty, isArray, isUndefined } from '../utils/utils';

@Pipe({
  name: 'groupBy',
  standalone: false
})
export class GroupByPipe implements PipeTransform {
  public transform(input: unknown, prop: string): Array<{ key: string; value: unknown[] }> | unknown {
    if (!isArray(input)) {
      return input;
    }

    const arr: Record<string, unknown[]> = {};

    for (const value of input as unknown[]) {
      const field = getProperty(value as Record<string, unknown>, prop) as string;

      if (isUndefined(arr[field])) {
        arr[field] = [];
      }

      arr[field].push(value);
    }

    return Object.keys(arr).map(key => ({ key, value: arr[key] }));
  }
}

@NgModule({
  declarations: [GroupByPipe],
  exports: [GroupByPipe],
})
export class NgGroupByPipeModule {}
