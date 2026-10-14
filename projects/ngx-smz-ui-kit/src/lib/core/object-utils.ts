/* eslint-disable @typescript-eslint/typedef -- utilitario portado, tipos implicitos */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/**
 * Utilitarios de objeto usados pelos componentes de dados (tabela, arvore, selects).
 * Substitui o `ObjectUtils` do PrimeNG, com a mesma semantica dos metodos usados.
 */
export class SmzObjectUtils {
  public static isEmpty(value: any): boolean {
    return (
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0) ||
      (!(value instanceof Date) && typeof value === 'object' && Object.keys(value).length === 0)
    );
  }

  public static isNotEmpty(value: any): boolean {
    return !SmzObjectUtils.isEmpty(value);
  }

  public static isFunction(value: any): boolean {
    return !!(value && value.constructor && value.call && value.apply);
  }

  /** Le um campo de um objeto; aceita caminho com ponto (`a.b.c`) ou funcao. */
  public static resolveFieldData(data: any, field: any): any {
    if (!data || !field) return null;

    try {
      const value = data[field];
      if (SmzObjectUtils.isNotEmpty(value)) return value;
    }
    catch {
      // segue para a resolucao por caminho
    }

    if (Object.keys(data).length) {
      if (SmzObjectUtils.isFunction(field)) return field(data);
      if (field.indexOf('.') === -1) return data[field];

      let value = data;
      for (const part of field.split('.')) {
        if (value == null) return null;
        value = value[part];
      }
      return value;
    }

    return null;
  }

  public static equals(first: any, second: any, field?: string): boolean {
    if (field) {
      return SmzObjectUtils.resolveFieldData(first, field) === SmzObjectUtils.resolveFieldData(second, field);
    }
    return SmzObjectUtils.deepEquals(first, second);
  }

  public static deepEquals(first: any, second: any): boolean {
    if (first === second) return true;

    if (first && second && typeof first === 'object' && typeof second === 'object') {
      const firstIsArray = Array.isArray(first);
      const secondIsArray = Array.isArray(second);
      if (firstIsArray !== secondIsArray) return false;

      if (firstIsArray && secondIsArray) {
        if (first.length !== second.length) return false;
        return first.every((item: any, index: number) => SmzObjectUtils.deepEquals(item, second[index]));
      }

      const firstIsDate = first instanceof Date;
      const secondIsDate = second instanceof Date;
      if (firstIsDate !== secondIsDate) return false;
      if (firstIsDate && secondIsDate) return first.getTime() === second.getTime();

      const keys = Object.keys(first);
      if (keys.length !== Object.keys(second).length) return false;
      return keys.every((key) => Object.prototype.hasOwnProperty.call(second, key) && SmzObjectUtils.deepEquals(first[key], second[key]));
    }

    // NaN === NaN
    return first !== first && second !== second;
  }

  /** Move um item de `from` para `to` (muta o array). */
  public static reorderArray(value: any[], from: number, to: number): void {
    if (value && from !== to) {
      if (to >= value.length) {
        to %= value.length;
        from %= value.length;
      }
      value.splice(to, 0, value.splice(from, 1)[0]);
    }
  }

  public static removeAccents(text: string): string {
    return text && typeof text === 'string' ? text.normalize('NFD').replace(/[̀-ͯ]/g, '') : text;
  }

  /**
   * Compara dois valores respeitando valores vazios (vazio vai para o fim na ordem ascendente).
   * `locale` define o collator usado para strings (com ordenacao numerica).
   */
  public static compare(first: any, second: any, locale?: string, order = 1): number {
    const emptyFirst = SmzObjectUtils.isEmpty(first);
    const emptySecond = SmzObjectUtils.isEmpty(second);

    if (emptyFirst && emptySecond) return 0;
    if (emptyFirst) return order;
    if (emptySecond) return -order;
    if (typeof first === 'string' && typeof second === 'string') {
      return new Intl.Collator(locale, { numeric: true }).compare(first, second);
    }
    return first < second ? -1 : first > second ? 1 : 0;
  }

  public static sort(first: any, second: any, order = 1, locale?: string, nullSortOrder = 1): number {
    const result = SmzObjectUtils.compare(first, second, locale, order);
    let finalOrder = order;

    // nullSortOrder === 1: nulos no fim (como no Excel)
    if (SmzObjectUtils.isEmpty(first) || SmzObjectUtils.isEmpty(second)) {
      finalOrder = nullSortOrder === 1 ? order : nullSortOrder;
    }
    return finalOrder * result;
  }
}

let lastId = 0;

/** Gera ids unicos para elementos (`smz_id_1`, `smz_id_2`...). Substitui o `UniqueComponentId` do PrimeNG. */
export function smzUniqueId(prefix = 'smz_id_'): string {
  lastId++;
  return `${prefix}${lastId}`;
}
