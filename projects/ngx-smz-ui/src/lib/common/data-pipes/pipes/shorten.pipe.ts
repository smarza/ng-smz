import { Pipe, PipeTransform } from '@angular/core';
import { isString } from './pipe-helpers';

@Pipe({ name: 'shorten', standalone: true })
export class ShortenPipe implements PipeTransform {

  public transform(input: string, length?: number, suffix?: string, wordBreak?: boolean): string;
  public transform(input: unknown, length?: number, suffix?: string, wordBreak?: boolean): unknown;

  public transform(text: unknown, length: number = 0, suffix: string = '', wordBreak: boolean = true): string | unknown {
    if (!isString(text)) {
      return text;
    }

    const str = text as string;

    if (str.length > length) {
      if (wordBreak) {
        return str.slice(0, length) + suffix;
      }

      if (str.indexOf(' ', length) !== -1) {
        return str.slice(0, str.indexOf(' ', length)) + suffix;
      }
    }

    return str;
  }
}