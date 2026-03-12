import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'as',
  pure: true,
  standalone: false
})
export class AsPipe implements PipeTransform {

  public transform<T>(value: unknown, _typeRef: (new (...args: unknown[]) => T) | T): T {
    void _typeRef;

    return value as T;
  }

}