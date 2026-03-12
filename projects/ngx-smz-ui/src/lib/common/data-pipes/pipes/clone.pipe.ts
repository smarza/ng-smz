import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { cloneDeep } from 'lodash-es';
@Pipe({
  name: 'clone',
  standalone: false
})

@Injectable()
export class ClonePipe implements PipeTransform {

  public transform<T>(data: T): T {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- lodash cloneDeep generic
    return cloneDeep(data) as T;
  }

}
