/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- string/replace on dynamic JSON */
import { Pipe, PipeTransform } from '@angular/core';
import { shorten } from '../../utils/utils';

@Pipe({
  name: 'prettyjson',
  pure: true,
  standalone: false
})
export class PrettyJsonPipe implements PipeTransform {

  public transform(value: unknown, args: [boolean?, number?] = [true, 3]): string {
    try {
      return this.applyColors(
        typeof value === 'object' ? value : JSON.parse(String(value)),
        args[0] ?? false,
        args[1] ?? 4
      );
    }
    catch {
      return this.applyColors({ error: 'Invalid JSON' }, args[0] ?? false, args[1] ?? 4);
    }
  }

  public applyColors(obj: unknown, showNumebrLine: boolean = false, padding: number = 4): string {
    // line number start from 1
    let line = 1;

    let str: string;
    if (typeof obj !== 'string') {
      str = JSON.stringify(obj, undefined, 3);
    }
    else {
      str = obj;
    }

    /**
     * Converts special charaters like &, <, > to equivalent HTML code of it
     */
    str = str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    /* taken from https://stackoverflow.com/a/7220510 */

    /**
     * wraps every datatype, key for e.g
     * numbers from json object to something like
     * <span class="number" > 234 </span>
     * this is why needed custom themeClass which we created in _global.css
     * @return final bunch of span tags after all conversion
     */
    str = str.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match: string) => {
        // class to be applied inside pre tag
        let themeClass = 'number';
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            themeClass = 'key';
          }
          else {
            themeClass = 'string';
          }
        }
        else if (/true|false/.test(match)) {
          themeClass = 'boolean';
        }
        else if (/null/.test(match)) {
          themeClass = 'null';
        }

        const shortMatch = shorten(match, 150, '(...)');
        return '<span class="' + themeClass + '">' + shortMatch + '</span>';
      }
    );

    /**
     * Regex for the start of the line, insert a number-line themeClass tag before each line
     */
    const content = showNumebrLine
      ? str.replace(
        /^/gm,
        () =>
          `<span class="number-line pl-3 select-none" >${String(line++).padEnd(padding)}</span>`
      )
      : str;

    return `<pre class="pretty-json">${content}</pre>`;
  }
}