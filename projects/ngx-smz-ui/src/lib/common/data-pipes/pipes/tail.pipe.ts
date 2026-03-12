import { Pipe, PipeTransform } from '@angular/core';
import { getLastElements } from '../../utils/utils';

@Pipe({
  name: 'smzTail',
  standalone: false
})
export class SmzTailPipe implements PipeTransform {

  public transform<T>(input: T, num?: number): T;
  public transform(input: unknown[], num?: number): unknown[];

  public transform(input: unknown, num: number = 0): unknown {
    return getLastElements(input as unknown[], num);
  }
}