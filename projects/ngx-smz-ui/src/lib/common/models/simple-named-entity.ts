/* eslint-disable @typescript-eslint/no-empty-object-type -- marker interface for domain */
export type SimpleNamedEntity = SimpleEntity<string>;

export interface SimpleEntity<T>
{
    id: T;
    name: string;
}

export interface SimpleParentEntity<T>
{
    parentId: T;
    data: SimpleEntity<T>[];
}

export interface ParentEntity<TKey, TData>
{
    parentId: TKey;
    data: TData[];
}

// nameof<SimpleNamedEntity>('name');
export const nameof = <T>(name: Extract<keyof T, string>): string => name;


// namesof<SmzRouteData, SimpleNamedEntity>('title', 'name');
export const namesof = <T, U>(first: Extract<keyof T, string>, second: Extract<keyof U, string>, separator: string = '.'): string => `${first}${separator}${second}`;

/*
    Map {property_name}.id properties to {property_name}Id in Javascript objects
*/
export function flattenObject<T>(data: Record<string, unknown>): T {
  const result: Record<string, unknown> = {};

  for (const key of Object.keys(data)) {
    const value = data[key];

    if (value != null && typeof value === 'object' && 'id' in value) {
      result[key + 'Id'] = (value as { id: unknown }).id;
    }
    else {
      result[key] = value;
    }
  }

  for (const key of Object.keys(result)) {
    if (Object.keys(result).find((x: string) => x === key + 'Id') != null) {
      result[key] = undefined;
    }
  }

  return result as T;
}