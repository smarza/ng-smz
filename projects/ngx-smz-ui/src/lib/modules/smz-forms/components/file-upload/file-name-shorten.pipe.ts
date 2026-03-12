import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fileNameShorten',
  standalone: false
})

export class FileNameShortenPipe implements PipeTransform {
  public transform(value: string, length: number, separator: string): string {

    if (length === null || length === undefined || value === null || value === undefined || value.length <= length) {
      return value;
    }

    separator = separator || '...';

    const sepLen = separator.length,
      charsToShow = length - sepLen,
      frontChars = Math.ceil(charsToShow/2),
      backChars = Math.floor(charsToShow/2);

    return value.substr(0, frontChars) +
           separator +
           value.substr(value.length - backChars);

  }
}
