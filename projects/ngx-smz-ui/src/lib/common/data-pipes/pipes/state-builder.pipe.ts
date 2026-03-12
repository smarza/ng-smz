import { Pipe, PipeTransform } from '@angular/core';
import { cloneDeep } from 'lodash-es';

@Pipe({
  name: 'stateBuilder',
  standalone: false
})

export class StateBuilderPipe implements PipeTransform {

  public transform<T>(state: (...args: unknown[]) => T, ...args: unknown[]): T {
    const temp = { args };
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- cloneDeep from lodash-es
    const cloned = cloneDeep(temp) as { args: unknown[] };

    return state(...cloned.args);
  }
}