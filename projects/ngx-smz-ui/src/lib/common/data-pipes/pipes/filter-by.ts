import { Pipe, PipeTransform } from '@angular/core';
import {
  extractDeepPropertyByMapKey,
  extractDeepPropertyByParentMapKey,
  isBoolean,
  isNumberFinite,
  isString,
  isUndefined,
} from './pipe-helpers';

@Pipe({ name: 'filterBy', standalone: true })
export class FilterByPipe implements PipeTransform {

  public transform<T>(input: T, props: Array<string>, search?: unknown, strict?: boolean): T;
  public transform(input: unknown[], props: Array<string>, search?: unknown, strict?: boolean): unknown[];
  public transform(input: unknown, props: Array<string>, search: unknown = '', strict: boolean = false): unknown {
    if (
      !Array.isArray(input) ||
      (!Array.isArray(search) && !isString(search) && !isNumberFinite(search) && !isBoolean(search))
    ) {
      return input;
    }

    const terms = String(search)
      .toLowerCase()
      .split(',');

    return input.filter((obj: unknown) => props.some((prop: string) => terms.some((term: string) => {
      const value = extractDeepPropertyByMapKey(obj, prop);
      const { props: pathParts, tail } = extractDeepPropertyByParentMapKey(obj, prop);

      if (isUndefined(value) && !isUndefined(pathParts) && Array.isArray(pathParts)) {
        return pathParts.some((parent: unknown) => {
          const str = String((parent as Record<string, unknown>)[tail]).toLowerCase();

          return strict ? str === term : str.indexOf(term) !== -1;
        });
      }

      if (isUndefined(value)) {
        return false;
      }

      const strValue: string = String(value).toLowerCase();

      return strict ? term === strValue : strValue.indexOf(term) !== -1;
    })));
  }
}