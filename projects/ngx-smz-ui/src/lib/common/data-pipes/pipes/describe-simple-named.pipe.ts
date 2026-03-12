/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return -- cloneDeep/slice/map/join */
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { cloneDeep } from 'lodash-es';
import { SimpleNamedEntity } from '../../models/simple-named-entity';

@Pipe({
  name: 'describeSimpleNamed',
  standalone: false
})

@Injectable()
export class DescribeSimpleNamedPipe implements PipeTransform {

  public transform(data: SimpleNamedEntity[], max: number): string {
    if (max != null && data.length === max) {
      return 'Todos';
    }

    const limit = max ?? 3;
    if (data.length > limit) {
      return cloneDeep(data).slice(0, limit).map((x: SimpleNamedEntity) => x.name).join(', ') + ` e mais ${data.length - limit}...`;
    }

    return data.map((x: SimpleNamedEntity) => x.name).join(', ');
  }

}
