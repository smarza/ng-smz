import { inject, Injectable } from '@angular/core';
import { SimpleNamedEntity } from '../models/simple-named-entity';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';
import { GlobalInjector } from './global-injector';
import moment from 'moment';
import { SmzFilterMatchMode, SmzFilterService, SmzLocaleService } from '@ngx-smz/ui-kit';

@Injectable({
  providedIn: 'root'
})
export class PrimeConfigService {

  private readonly smzLocale = inject(SmzLocaleService);

  private readonly filterUtils = inject(SmzFilterService);

  /**
   * Registra os filtros do core e aplica os modos de filtro e a tradução do `SmzUiBuilder` no kit. Já roda na
   * inicialização por `NgxSmzUiModule.forRoot`; chamar de novo só regrava os mesmos valores.
   */
  public init(): void {
    this.filters();
    this.setFilterMatchModeOptions();
    this.setTranslation();
  }

  private filters(): void {

    this.filterUtils.register(SmzFilterMatchMode.DATE_IS, (value: Date, filter: Date): boolean => {
      if (filter == null) {
        return true;
      }

      if (value == null) {
        return false;
      }

      const isTimeIgnored =
        filter.getHours() === 0 &&
        filter.getMinutes() === 0 &&
        filter.getSeconds() === 0;

      if (isTimeIgnored) {
      // Compara apenas a data (dia, mês, ano)
        return moment(value).isSame(filter, 'day');
      }
      else {
      // Compara a data completa (data e hora)
        return moment(value).isSame(filter, 'minute');
      }
    });

    this.filterUtils.register(SmzFilterMatchMode.DATE_BEFORE, (value: Date, filter: Date): boolean => {
      if (filter == null) {
        return true;
      }

      if (value == null) {
        return false;
      }

      return value == null ? false : moment(value)?.isBefore(filter);
    });

    this.filterUtils.register(SmzFilterMatchMode.DATE_AFTER, (value: Date, filter: Date): boolean => {
      if (filter == null) {
        return true;
      }

      if (value == null) {
        return false;
      }

      return value == null ? false : moment(value)?.isAfter(filter);
    });

    this.filterUtils.register(SmzFilterMatchMode.DATE_IS_NOT, (value: Date, filter: Date): boolean => {
      if (filter == null) {
        return true;
      }

      if (value == null) {
        return false;
      }

      return value == null ? false : !moment(value)?.isSame(filter);
    });

    // todas as palavras (separadas por espaco) precisam existir no valor, em qualquer ordem; sem acento e sem diferenciar maiusculas
    this.filterUtils.register('containsAllWords', (value: unknown, filter: unknown, locale?: string): boolean => {
      if (filter == null || String(filter).trim() === '') {
        return true;
      }

      if (value == null) {
        return false;
      }

      const normalize = (text: string): string => (SmzObjectUtils.removeAccents(text) as string).toLocaleLowerCase(locale);
      const subject = normalize(String(value));

      return normalize(String(filter)).split(/\s+/).filter(word => word !== '').every(word => subject.includes(word));
    });

    this.filterUtils.register('multiselectById', (value: string, filter: { id: string }[]): boolean => filter?.findIndex(x => x.id === value) > -1);
    this.filterUtils.register('multiselectByValue', (value: string, filter: { value: string }[]): boolean => filter?.findIndex(x => x.value === value) > -1);

    this.filterUtils.register('multiselectByString', (value: string, filter: string[]): boolean => (filter == null || filter?.length === 0 ? true : filter?.findIndex(x => x === value) > -1));

    this.filterUtils.register('dropdown', (value: string, filter: { value: string }[]): boolean => filter == null || Reflect.get(filter, 'id') === value );

    // register filter type for array items, when filter has one or more of values
    this.filterUtils.register('array-some', (value: SimpleNamedEntity[], filters: SimpleNamedEntity[]) => {
      // console.log('array-some', value, filters);
      if (filters === undefined || filters === null || filters.length === 0) {
        return true;
      }
      const results = value?.some(v => filters?.some(f => f.id === v.id));
      return results;
    });

    // register filter type for array items, when filter has every value
    this.filterUtils.register('array-every', (value: unknown[], filters: unknown) => {
      const filterArray = Array.isArray(filters) ? filters : [];
      if (filterArray.length === 0) {
        return true;
      }

      return value.every(v => (filterArray as unknown[]).includes(v));
    });
  }

  private setFilterMatchModeOptions(): void {
    this.smzLocale.filterMatchModeOptions = {
      text: [
        SmzFilterMatchMode.CONTAINS,
        SmzFilterMatchMode.STARTS_WITH,
        SmzFilterMatchMode.NOT_CONTAINS,
        SmzFilterMatchMode.ENDS_WITH,
        SmzFilterMatchMode.EQUALS,
        SmzFilterMatchMode.NOT_EQUALS
      ],
      numeric: [
        SmzFilterMatchMode.EQUALS,
        SmzFilterMatchMode.NOT_EQUALS,
        SmzFilterMatchMode.LESS_THAN,
        SmzFilterMatchMode.LESS_THAN_OR_EQUAL_TO,
        SmzFilterMatchMode.GREATER_THAN,
        SmzFilterMatchMode.GREATER_THAN_OR_EQUAL_TO
      ],
      date: [
        SmzFilterMatchMode.DATE_IS,
        SmzFilterMatchMode.DATE_IS_NOT,
        SmzFilterMatchMode.DATE_BEFORE,
        SmzFilterMatchMode.DATE_AFTER
      ]
    };
  }

  private setTranslation(): void {
    this.smzLocale.setTranslation(GlobalInjector.config.locale.translation);
  }

}