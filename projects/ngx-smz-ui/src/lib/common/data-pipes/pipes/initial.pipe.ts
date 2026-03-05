import { Pipe, PipeTransform } from '@angular/core';
import { getFirstElements } from '../../utils/utils';

@Pipe({
  name: 'smzInitial',
  standalone: false
})
export class SmzInitialPipe implements PipeTransform {

  public transform(input: unknown[], num: number): unknown[];
  public transform(input: unknown): unknown;

  public transform(input: unknown, num: number = 0): unknown[] {
    return getFirstElements(input as unknown[], num) as unknown[];
  }
}
