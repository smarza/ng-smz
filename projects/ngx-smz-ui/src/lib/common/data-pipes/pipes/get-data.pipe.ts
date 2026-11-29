import { Pipe, PipeTransform } from '@angular/core';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

@Pipe({
  name: 'getData',
  standalone: false
})

export class SmzGetDataPipe implements PipeTransform {

  public transform(
    data: unknown,
    field: string,
    dataTransform: ((value: string, row: unknown, index: number) => string) | null | undefined,
    index: number
  ): { result: string } {
    if (data == null) {
      return { result: '' };
    }

    const rawValue = SmzObjectUtils.resolveFieldData(data, field) as string;

    return { result: dataTransform != null ? dataTransform(rawValue, data, index) : String(rawValue) };
  }

}
