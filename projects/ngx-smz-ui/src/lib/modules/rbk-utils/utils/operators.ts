/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Observable } from 'rxjs';
import { FixDatesOptions, fixDateProperties } from './utils';

/**
 * Converte em `Date` as datas da resposta. Chaves `date*`, `*Date` e `birthdate` viram data sem hora;
 * para uma chave dessas que carrega hora, use `fixDates({ keepTime: ['scheduleDate'] })`.
 */
export function fixDates(options?: FixDatesOptions) {
  return function <T>(source: Observable<T>): Observable<T> {
    return new Observable(subscriber => {
      source.subscribe({
        next(value) {
          fixDateProperties(value, options);
          subscriber.next(value);
        },
        error(error) {
          subscriber.error(error);
        },
        complete() {
          subscriber.complete();
        }
      });
    });
  };
}