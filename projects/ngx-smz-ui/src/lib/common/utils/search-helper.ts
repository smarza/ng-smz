import { SmzObjectUtils } from '@ngx-smz/ui-kit';

export function GlobalFilter<T>(array: T[], search: string, propertyPaths: string[], matchMode: 'contain'): T[] {
  const normalized = String(search);
  const searchWords: string[] = (SmzObjectUtils.removeAccents(normalized) as string).toLocaleLowerCase().split(' ');

  const results: T[] = [];

  array.forEach((item: T) => {

    let includeToResult = false;

    propertyPaths.forEach((property: string) => {
      const value = SmzObjectUtils.resolveFieldData(item, property) as unknown;
      const match = searchWords.some((word: string) => {

        switch (matchMode) {
        case 'contain':
          return FilterContains(value, word);

        default:
          return false;
        }

      });

      if (match) {
        includeToResult = true;
      }
    });

    if (includeToResult) {
      results.push(item);
    }
  });

  return results;
}

export function FilterContains(value: unknown, filter: unknown, filterLocale?: string): boolean {
  if (filter === undefined || filter === null || (typeof filter === 'string' && filter.trim() === '')) {
    return true;
  }

  if (value === undefined || value === null) {
    return false;
  }

  const filterValue = filter;
  const stringValue = (SmzObjectUtils.removeAccents(String(value)) as string).toLocaleLowerCase(filterLocale);

  return stringValue.indexOf(String(filterValue)) !== -1;
}