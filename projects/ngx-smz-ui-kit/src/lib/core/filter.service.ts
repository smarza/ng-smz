/* eslint-disable eqeqeq, max-len -- semantica de comparacao frouxa herdada do filtro original (ex.: 1 == "1") */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/typedef */
import { Injectable } from '@angular/core';
import { SmzObjectUtils } from './object-utils';

export type SmzFilterFunction = (value: any, filter: any, filterLocale?: string) => boolean;

const isEmptyFilter = (filter: any): boolean => filter === undefined || filter === null || (typeof filter === 'string' && filter.trim() === '');
const normalize = (value: any, locale?: string): string => SmzObjectUtils.removeAccents(value.toString()).toLocaleLowerCase(locale);

/**
 * Funcoes de filtro por modo (`contains`, `equals`, `dateIs`...) usadas pela tabela. Substitui o `FilterService` do PrimeNG.
 * Modos proprios podem ser adicionados com `register`.
 */
@Injectable({ providedIn: 'root' })
export class SmzFilterService {
  public filters: Record<string, SmzFilterFunction> = {
    startsWith: (value, filter, locale) => {
      if (isEmptyFilter(filter)) return true;
      if (value === undefined || value === null) return false;
      return normalize(value, locale).slice(0, normalize(filter, locale).length) === normalize(filter, locale);
    },
    contains: (value, filter, locale) => {
      if (isEmptyFilter(filter)) return true;
      if (value === undefined || value === null) return false;
      return normalize(value, locale).indexOf(normalize(filter, locale)) !== -1;
    },
    notContains: (value, filter, locale) => {
      if (isEmptyFilter(filter)) return true;
      if (value === undefined || value === null) return true;
      return normalize(value, locale).indexOf(normalize(filter, locale)) === -1;
    },
    endsWith: (value, filter, locale) => {
      if (isEmptyFilter(filter)) return true;
      if (value === undefined || value === null) return false;
      const filterValue = normalize(filter, locale);
      const stringValue = normalize(value, locale);
      return stringValue.indexOf(filterValue, stringValue.length - filterValue.length) !== -1;
    },
    equals: (value, filter, locale) => {
      if (isEmptyFilter(filter)) return true;
      if (value === undefined || value === null) return false;
      if (value.getTime && filter.getTime) return value.getTime() === filter.getTime();
      if (value == filter) return true;
      return normalize(value, locale) == normalize(filter, locale);
    },
    notEquals: (value, filter, locale) => {
      if (isEmptyFilter(filter)) return false;
      if (value === undefined || value === null) return true;
      if (value.getTime && filter.getTime) return value.getTime() !== filter.getTime();
      if (value == filter) return false;
      return normalize(value, locale) != normalize(filter, locale);
    },
    in: (value, filter) => {
      if (filter === undefined || filter === null || filter.length === 0) return true;
      for (const entry of filter) {
        if (SmzObjectUtils.equals(value, entry)) return true;
      }
      return false;
    },
    between: (value, filter) => {
      if (filter == null || filter[0] == null || filter[1] == null) return true;
      if (value === undefined || value === null) return false;
      if (value.getTime) return filter[0].getTime() <= value.getTime() && value.getTime() <= filter[1].getTime();
      return filter[0] <= value && value <= filter[1];
    },
    lt: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      if (value.getTime && filter.getTime) return value.getTime() < filter.getTime();
      return value < filter;
    },
    lte: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      if (value.getTime && filter.getTime) return value.getTime() <= filter.getTime();
      return value <= filter;
    },
    gt: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      if (value.getTime && filter.getTime) return value.getTime() > filter.getTime();
      return value > filter;
    },
    gte: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      if (value.getTime && filter.getTime) return value.getTime() >= filter.getTime();
      return value >= filter;
    },
    is: (value, filter, locale) => this.filters['equals'](value, filter, locale),
    isNot: (value, filter, locale) => this.filters['notEquals'](value, filter, locale),
    before: (value, filter) => this.filters['lt'](value, filter),
    after: (value, filter) => this.filters['gt'](value, filter),
    dateIs: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      return value.toDateString() === filter.toDateString();
    },
    dateIsNot: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      return value.toDateString() !== filter.toDateString();
    },
    dateBefore: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      return value.getTime() < filter.getTime();
    },
    dateAfter: (value, filter) => {
      if (filter === undefined || filter === null) return true;
      if (value === undefined || value === null) return false;
      return value.getTime() > filter.getTime();
    },
  };

  /** Filtra `data` mantendo os itens em que algum dos `fields` satisfaz o modo. */
  public filter(data: any[], fields: any[], value: any, matchMode: string, locale?: string): any[] {
    const result: any[] = [];
    if (!data) return result;

    for (const item of data) {
      for (const field of fields) {
        const fieldValue = SmzObjectUtils.resolveFieldData(item, field);
        if (this.filters[matchMode](fieldValue, value, locale)) {
          result.push(item);
          break;
        }
      }
    }
    return result;
  }

  /** Registra (ou sobrescreve) um modo de filtro. */
  public register(rule: string, fn: SmzFilterFunction): void {
    this.filters[rule] = fn;
  }
}
