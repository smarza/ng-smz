/* eslint-disable @typescript-eslint/no-unsafe-assignment -- dynamic object/array utils */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- dynamic property access */
/* eslint-disable @typescript-eslint/no-unsafe-return -- dynamic returns */
/* eslint-disable @typescript-eslint/no-unsafe-call -- dynamic apply/call */
/* eslint-disable no-underscore-dangle -- __isDeepObject__ internal marker */
/* eslint-disable no-bitwise -- numeric index utils */
/* eslint-disable no-console -- debug helpers */
/* eslint-disable @typescript-eslint/no-this-alias -- debounce pattern */
/* eslint-disable prefer-rest-params -- debounce variadic signature */
/* eslint-disable no-prototype-builtins -- hasOwnProperty check in merge */
/* eslint-disable @typescript-eslint/typedef -- legacy utils params */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types -- legacy utils */
import { SimpleNamedEntity } from '../models/simple-named-entity';
import { b64toBlob, handleBase64 } from './base64-helper';
import { GlobalInjector } from '../services/global-injector';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { SmzEnvironment } from '../../config';
import { SmzObjectUtils, SmzUiTreeNode } from '@ngx-smz/ui-kit';

export function getFirst<T>(array: T[]): T | null {
  return array == null || array.length === 0 ? null : array[0];
}

export type CollectionPredicate = (item?: unknown, index?: number, collection?: unknown[]) => boolean;

export function isUndefined(value: unknown): value is undefined {
  return typeof value === 'undefined';
}

export function isNull(value: unknown): value is null {
  return value === null;
}

export function isConvertibleToNumber(value: string): boolean {
  if (value == null) {
    return false;
  }

  // Tenta converter a string para um número
  const convertedValue = Number(value);

  // Verifica se a conversão resultou em um valor NaN (não é número)
  // E também garante que o valor original não seja uma string vazia
  return !isNaN(convertedValue) && value?.toString().trim() !== '';
}


export function isNumber(value: unknown): value is number {
  return typeof value === 'number';
}

export function isNumberFinite(value: unknown): value is number {
  return isNumber(value) && isFinite(value);
}

// Not strict positive
export function isPositive(value: number): boolean {
  return value >= 0;
}

export function isInteger(value: number): boolean {
  // No rest, is an integer
  return value % 1 === 0;
}

export function compareInsensitive(str1: string, str2: string): boolean {
  return str1?.toLocaleLowerCase() === str2?.toLocaleLowerCase();
}

export function compare(str1: string, str2: string): boolean {
  return str1 === str2;
}

export function isNil(value: unknown): value is null | undefined {
  return value === null || typeof value === 'undefined';
}

export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isObject(value: unknown): value is object {
  return value !== null && typeof value === 'object';
}

export function isArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

export function isFunction(value: unknown): value is (...args: unknown[]) => unknown {
  return typeof value === 'function';
}

export function toDecimal(value: number, decimal: number): number {
  return Math.round(value * Math.pow(10, decimal)) / Math.pow(10, decimal);
}

export function upperFirst(value: string): string {
  return value.slice(0, 1).toUpperCase() + value.slice(1);
}

export function createRound(method: string): (value: number, precision?: number) => number {
  const func = (Math as unknown as Record<string, (value: number, precision?: number) => number>)[method];
  return function (value: number, precision: number = 0): number {
    if (typeof value === 'string') {
      throw new TypeError('Rounding method needs a number');
    }

    if (typeof precision !== 'number' || isNaN(precision)) {
      precision = 0;
    }

    if (precision) {
      let pair = `${value}e`.split('e');
      const val = func(parseFloat(`${pair[0]}e` + (+pair[1] + precision)));

      pair = `${val}e`.split('e');
      return +(pair[0] + 'e' + (+pair[1] - precision));
    }

    return func(value);
  };
}

export function leftPad(str: string, len: number = 0, ch: string | number = ' '): string {
  str = String(str);
  ch = toString(ch as number);
  let i = -1;
  const length = len - str.length;

  while (++i < length && str.length + ch.length <= len) {
    str = ch + str;
  }

  return str;
}

export function rightPad(str: string, len: number = 0, ch: string | number = ' '): string {
  str = String(str);
  ch = toString(ch as number);

  let i = -1;
  const length = len - str.length;

  while (++i < length && str.length + ch.length <= len) {
    str += ch;
  }

  return str;
}

export function toString(value: number | string): string {
  return `${value}`;
}

export function pad(str: string, len: number = 0, ch: string | number = ' '): string {
  str = String(str);
  ch = toString(ch);
  let i = -1;
  const length = len - str.length;

  let left = true;
  while (++i < length) {
    const l = str.length + ch.length <= len ? str.length + ch.length : str.length + 1;

    if (left) {
      str = leftPad(str, l, ch);
    }
    else {
      str = rightPad(str, l, ch);
    }

    left = !left;
  }

  return str;
}

export function flatten<T>(input: unknown[], index: number = 0): T[] {
  if (index >= input.length) {
    return input as T[];
  }

  if (isArray(input[index])) {
    return flatten(input.slice(0, index).concat(input[index] as unknown[], input.slice(index + 1)), index);
  }

  return flatten(input, index + 1);
}

export function getProperty(value: Record<string, unknown>, key: string): unknown {
  if (isNil(value) || !isObject(value)) {
    return undefined;
  }

  const keys: string[] = key.split('.');
  const firstKey = keys.shift();
  if (firstKey == null) {
    return value[key];
  }
  let result: unknown = value[firstKey];

  for (const keyPart of keys) {
    if (isNil(result) || !isObject(result)) {
      return undefined;
    }

    result = (result as Record<string, unknown>)[keyPart];
  }

  return result;
}

export function sum(input: Array<number>, initial = 0): number {
  return input.reduce((previous: number, current: number) => previous + current, initial);
}

// http://stackoverflow.com/questions/6274339/how-can-i-shuffle-an-array-in-javascript
export function shuffle(input: unknown): unknown[] | unknown {
  if (!isArray(input)) {
    return input;
  }

  const copy = [...input];

  for (let i = copy.length; i; --i) {
    const j = Math.floor(Math.random() * i);
    const x = copy[i - 1];
    copy[i - 1] = copy[j];
    copy[j] = x;
  }

  return copy;
}

export function deepIndexOf(collection: unknown[], value: unknown): number {
  let index = -1;
  const length = collection.length;

  while (++index < length) {
    if (deepEqual(value, collection[index])) {
      return index;
    }
  }

  return -1;
}

export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) {
    return true;
  }

  if (!(typeof a === 'object' && typeof b === 'object')) {
    return a === b;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  // Test for A's keys different from B.
  const hasOwn = Object.prototype.hasOwnProperty;
  for (let i = 0; i < keysA.length; i++) {
    const key = keysA[i];
    if (!hasOwn.call(b, keysA[i]) || !deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}

export function isDeepObject(object: unknown): boolean {
  return (object as { __isDeepObject__?: boolean })?.__isDeepObject__ === true;
}

export function wrapDeep(object: unknown): DeepWrapper {
  return new DeepWrapper(object);
}

export function unwrapDeep(object: unknown): unknown {
  if (isDeepObject(object)) {
    return (object as { data: unknown }).data;
  }

  return object;
}

export class DeepWrapper {
  public __isDeepObject__ = true;

  constructor(public data: unknown) {
  }
}

export function count(input: unknown): number | unknown {
  if (!isArray(input) && !isObject(input) && !isString(input)) {
    return input;
  }

  if (isObject(input)) {
    return Object.keys(input).map(value => input[value]).length;
  }

  return input.length;
}

export function empty(input: unknown): boolean | unknown {
  if (!isArray(input)) {
    return input;
  }

  return input.length === 0;
}

export function every(input: unknown, predicate: CollectionPredicate): unknown | boolean {
  if (!isArray(input) || !predicate) {
    return input;
  }

  let result = true;
  let i = -1;

  while (++i < input.length && result) {
    result = predicate(input[i], i, input);
  }

  return result;
}

export function takeUntil(input: unknown[], predicate: CollectionPredicate): unknown[] {
  let i = -1;
  const result: unknown[] = [];
  while (++i < input.length && !predicate(input[i], i, input)) {
    result[i] = input[i];
  }

  return result;
}

export function takeWhile(input: unknown[], predicate: CollectionPredicate): unknown[] {
  return takeUntil(input, (item: unknown, index: number, collection: unknown[]) => !predicate(item, index, collection));
}

export function replaceAll(string: string, search: string, replace: string): string {
  return string.split(search).join(replace);
}

export function createObjectFromString(
  str: string,
  value: unknown,
  separator = '_',
  _debug = false
): Record<string, unknown> {
  void _debug;
  const obj: Record<string, unknown> = {};
  // Caso queira ignorar partes vazias, use filter(Boolean)
  const props = str.split(separator).filter(Boolean);
  let currentObj = obj;
  for (let i = 0; i < props.length; i++) {
    const prop = props[i];
    currentObj[prop] = i === props.length - 1 ? value : {};
    currentObj = currentObj[prop] as Record<string, unknown>;
  }
  return obj;
}

export function deepMerge(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const srcVal = source[key];
      const tgtVal = target[key];
      if (
        typeof srcVal === 'object' && srcVal !== null &&
          tgtVal != null && typeof tgtVal === 'object'
      ) {
        deepMerge(tgtVal as Record<string, unknown>, srcVal as Record<string, unknown>);
      }
      else {
        target[key] = source[key];
      }
    }
  }
  return target;
}


export function replaceItem<T>(items: T[], newItem: T): T[] {
  const index = items.findIndex(x => (x as { id?: unknown }).id === (newItem as { id?: unknown }).id);

  if (index === -1) throw new Error('Elemento não encontrado no array');

  const result = [...items];
  result[index] = newItem;

  return result;
}

export function uuidv4(): string {
  function s4(): string {
    return Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1);
  }
  return s4() + s4() + '-' + s4() + '-' + s4() + '-' + s4() + '-' + s4() + s4() + s4();
}

export function capitalizeFirstLetter(value: string, charsLimit = 0): string {
  if (value == null) {return '';}

  const words = value?.toLowerCase().split(' ');

  return words.map((word) => {
    if (word?.length > charsLimit) {
      return word[0]?.toUpperCase() + word.substring(1).toLowerCase();
    }
    else {
      return word;
    }
  }).join(' ');

}

export function capitalizeWithSlash(value: string): string {
  return value?.replace(/\s+/g, '_')?.toUpperCase();
}

export function breakLinesForHtml(value: string): string {
  return value?.replace(/\n/g, '<br>');
}

export function removeElementFromArray(arr: unknown[], value: string, prop?: string): void {
  const property = prop != null ? prop : 'id';

  const index = arr.findIndex((i: unknown) => (i as Record<string, unknown>)[property] === value);

  if (index >= 0) {
    arr.splice(index, 1);
  }
}

export function sortArray<T>(data: T[], property: string, order = 1): T[] {
  return data.sort((obj1, obj2) => {
    if (Reflect.get(obj1 as object, property) > Reflect.get(obj2 as object, property)) {
      return order;
    }
    if (Reflect.get(obj1 as object, property) < Reflect.get(obj2 as object, property)) {
      return -order;
    }
    return 0;
  });
}

export function sortArrayOfObjects<T>(data: T[], dataPath: string, order = 1): T[] {
  return data.sort((obj1, obj2) => {
    if (SmzObjectUtils.resolveFieldData(obj1, dataPath) > SmzObjectUtils.resolveFieldData(obj2, dataPath)) {
      return order;
    }
    if (SmzObjectUtils.resolveFieldData(obj1, dataPath) < SmzObjectUtils.resolveFieldData(obj2, dataPath)) {
      return -order;
    }
    return 0;
  });
}

export function sortArrayOfStrings<T>(data: T[], order = 1): T[] {
  return data.sort((obj1, obj2) => {
    if (obj1 > obj2) {
      return order;
    }
    if (obj1 < obj2) {
      return -order;
    }
    return 0;
  });
}

export function isSimpleNamedEntity(obj: unknown): boolean {
  if (obj == null) {
    return false;
  }

  const o = obj as { id?: unknown; name?: unknown };
  return (o.id != null && o.name != null);
}

export function setNestedObject(obj: Record<string, unknown>, path: string, value: unknown): void {
  let schema: Record<string, unknown> = obj;
  const pList = path.split('.');
  const len = pList.length;
  for (let i = 0; i < len - 1; i++) {
    const elem = pList[i];
    if (!schema[elem]) {
      schema[elem] = {};
    }
    schema = schema[elem] as Record<string, unknown>;
  }

  schema[pList[len - 1]] = value;
}

export function longestStringInArray(array: string[]): string {
  let maxStr: number = array[0].length;
  let ans = array[0];
  for (let i = 1; i < array.length; i++) {
    const maxi = array[i].length;
    if (maxi > maxStr) {
      ans = array[i];
      maxStr = maxi;
    }
  }
  return ans;
}

export function debounce(
  func: (...args: unknown[]) => void,
  wait: number,
  immediate?: boolean
): (...args: unknown[]) => void {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  return function (this: unknown, ...args: unknown[]): void {
    const later = (): void => {
      timeout = undefined;
      if (!immediate) {
        func.apply(this, args);
      }
    };
    const callNow = immediate === true && timeout === undefined;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) {
      func.apply(this, args);
    }
  };
}

export class Wait {
  public throttlePause: boolean | undefined;
  public debounceTimer: ReturnType<typeof setTimeout> | undefined;

  public throttle = (callback: () => void, time: number): void => {
    if (this.throttlePause) {
      return;
    }

    this.throttlePause = true;
    setTimeout((): void => {
      callback();
      this.throttlePause = false;
    }, time);
  };

  public debounce = (callback: () => void, time: number): void => {
    window.clearTimeout(this.debounceTimer);
    this.debounceTimer = window.setTimeout(callback, time) as unknown as ReturnType<typeof setTimeout>;
  };
}

export function downloadBase64File(base64: string, fileName: string, extension: string): void {
  handleBase64(b64toBlob(base64), `${fileName}.${extension}`);
}

export function isNumeric(str: unknown): boolean {
  if (typeof str !== 'string') {
    return false;
  }
  return !isNaN(Number(str)) && !isNaN(parseFloat(str));
}

export const base64ToFile = async (
  url: string,
  filename: string,
  mimeType: string
): Promise<File> => {
  const res = await fetch(url);
  const buf = await res.arrayBuffer();
  return new File([buf], filename, { type: mimeType });
};

export function getTreeNodeFromKey(elements: SmzUiTreeNode[] | null, key: string): SmzUiTreeNode | null {
  if (elements != null) {
    let i: number;
    let result: SmzUiTreeNode | null = null;

    for (i = 0; result === null && i < elements.length; i++) {
      result = searchTreeNode(elements[i], key);

      if (result != null) {
        return result;
      }
    }
  }

  return null;
}

function searchTreeNode(element: SmzUiTreeNode, key: string): SmzUiTreeNode | null {
  if (element.key === key) {
    return element;
  }
  else if (element.children != null) {
    let i: number;
    let result: SmzUiTreeNode | null = null;

    for (i = 0; result === null && i < element.children.length; i++) {
      result = searchTreeNode(element.children[i], key);
    }

    return result;
  }

  return null;
}

export function shorten(text: unknown, length: number = 0, suffix: string = '', wordBreak: boolean = true): string {
  if (!isString(text)) {
    return typeof text === 'string' ? text : '';
  }

  if (text.length > length) {
    if (wordBreak) {
      return text.slice(0, length) + suffix;
    }

    // tslint:disable-next-line:no-bitwise
    if (~text.indexOf(' ', length)) {
      return text.slice(0, text.indexOf(' ', length)) + suffix;
    }
  }

  return text;
}

export function getFirstElement<T>(arr: T[] | null | undefined): T | undefined {
  return arr?.[0];
}


export function getFirstElements<T>(arr: T[], numElements: number): T[] {
  return arr?.slice(0, numElements);
}

export function getLastElements<T>(arr: T[], numElements: number): T[] {
  const startIndex = Math.max(0, arr.length - numElements);
  return arr?.slice(startIndex);
}

export function isNullOrEmptyString(str: string | null | undefined): boolean {
  return str === null || str === undefined || str.trim().length === 0;
}

export interface GenericObject {
  [key: string]: unknown;
}

export function cloneAndRemoveProperty(
  item: Record<string, unknown>,
  propertyToRemove: string
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(item).filter(([key]) => key !== propertyToRemove)
  ) as Record<string, unknown>;
}

export function cloneAndRemoveProperties(
  item: Record<string, unknown>,
  propertiesToRemove: string[]
): Record<string, unknown> {
  let clonedObject = { ...item };

  for (const property of propertiesToRemove) {
    clonedObject = Object.fromEntries(
      Object.entries(clonedObject).filter(([key]) => key !== property)
    ) as Record<string, unknown>;
  }

  return clonedObject;
}

export function toSimpleNamedEntity(item: unknown, idProperty: string = 'id', nameProperty: string = 'name'): SimpleNamedEntity {
  return {
    id: SmzObjectUtils.resolveFieldData(item, idProperty),
    name: SmzObjectUtils.resolveFieldData(item, nameProperty)
  };
}

export function downloadFromUrl(url: string, filename: string): void {
  const http: HttpClient = GlobalInjector.instance.get(HttpClient);

  http
    .get(url, { responseType: 'arraybuffer' })
    .subscribe((data: ArrayBuffer) => {
      const blob = new Blob([data]);
      const objectUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      link.click();
    });
}

export function downloadFromServerUrl(relativeUrl: string, filename: string): void {
  const http: HttpClient = GlobalInjector.instance.get(HttpClient);

  let path = inject(SmzEnvironment).serverUrl;

  if (relativeUrl.startsWith('/')) {
    path = `${path}${relativeUrl}`;
  }
  else {
    path = `${path}/${relativeUrl}`;
  }

  http
    .get(path, { responseType: 'arraybuffer' })
    .subscribe((data: ArrayBuffer) => {
      const blob = new Blob([data]);
      const objectUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      link.click();
    });
}