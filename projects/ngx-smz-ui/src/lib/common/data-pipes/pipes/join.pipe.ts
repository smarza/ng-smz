import { Injectable, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'join',
  standalone: false
})

@Injectable()
export class JoinPipe implements PipeTransform {

  public transform<T>(...arrays: T[][]): T[] {
    return ([] as T[]).concat(...arrays);
  }

}
