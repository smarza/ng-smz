/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return -- generic object/array helpers */
/* eslint-disable max-len */
export function isUndefined(value: unknown): boolean {
  return typeof value === 'undefined';
}

export function isNull(value: unknown): boolean {
  return value === null;
}

export function isFunction(value: unknown): boolean {
  return typeof value === 'function';
}

export function isNumber(value: unknown): boolean {
  return typeof value === 'number';
}

export function isString(value: unknown): boolean {
  return typeof value === 'string';
}

export function isBoolean(value: unknown): boolean {
  return typeof value === 'boolean';
}

export function isObject(value: unknown): boolean {
  return value !== null && typeof value === 'object';
}

export function isNumberFinite(value: unknown): boolean {
  return isNumber(value) && isFinite(value as number);
}

export function isVowel(letter: string): boolean {
  const vowels = ['a', 'e', 'i', 'o', 'u'];

  return vowels.indexOf(letter) !== -1;
}

export function ucFirst(text: string): string {
  const [part, ...split] = text.split(/\s/g);

  const ucd = part
    .toLowerCase()
    .split(/(?=['|-])/g)
    .map(
      (word: string) =>
        word.indexOf('-') + word.indexOf('\'') > -2
          ? word.slice(0, 2).toUpperCase() + word.slice(2)
          : word.slice(0, 1).toUpperCase() + word.slice(1)
    )
    .join('');

  return [ucd, ...split].join(' ');
}

export function applyPrecision(num: number, precision: number): number {
  if (precision <= 0) {
    return Math.round(num);
  }

  const tho = 10 ** precision;

  return Math.round(num * tho) / tho;
}

export function extractDeepPropertyByMapKey(obj: unknown, map: string): unknown {
  const keys = map.split('.');
  const head = keys.shift();
  const first = obj != null && typeof obj === 'object' ? (obj as Record<string, unknown>)[head ?? ''] : undefined;

  return keys.reduce(
    (prop: unknown, key: string) =>
      !isUndefined(prop) && !isNull(prop) && typeof prop === 'object' && !isUndefined((prop as Record<string, unknown>)[key])
        ? (prop as Record<string, unknown>)[key]
        : undefined,
    first
  );
}

export function extractDeepPropertyByParentMapKey(obj: unknown, map: string): { props: unknown; tail: string | undefined } {
  const keys = map.split('.');
  const tail = keys.pop();
  const props = extractDeepPropertyByMapKey(obj, keys.join('.'));

  return { props, tail };
}

export function getKeysTwoObjects(obj: unknown, other: unknown): string[] {
  const o = obj as Record<string, unknown>;
  const t = other as Record<string, unknown>;

  return [...Object.keys(o), ...Object.keys(t)].filter((key, index, array) => array.indexOf(key) === index);
}

export function isDeepEqual(obj: unknown, other: unknown): boolean {
  if (!isObject(obj) || !isObject(other)) {
    return obj === other;
  }

  const o = obj as Record<string, unknown>;
  const t = other as Record<string, unknown>;

  return getKeysTwoObjects(o, t).every(
    (key: string): boolean => {
      if (!isObject(o[key]) && !isObject(t[key])) {
        return o[key] === t[key];
      }
      if (!isObject(o[key]) || !isObject(t[key])) {
        return false;
      }

      return isDeepEqual(o[key], t[key]);
    }
  );
}