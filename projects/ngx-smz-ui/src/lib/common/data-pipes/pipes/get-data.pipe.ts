import { Pipe, PipeTransform } from '@angular/core';
import { ObjectUtils } from 'primeng/utils';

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

    const rawValue = ObjectUtils.resolveFieldData(data, field) as string;

    return { result: dataTransform != null ? dataTransform(rawValue, data, index) : String(rawValue) };
  }

}
