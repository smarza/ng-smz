/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */

import { Inject, Injectable, DOCUMENT } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeManagerService {
  public _document?: Document;
  public contentLink: { isLoaded: boolean, path: string, link: HTMLLinkElement }[] = [];
  constructor(@Inject(DOCUMENT) private readonly document: any) {
    this._document = document as Document;
  }

  public createCss(...paths: string[]): void {

    paths.forEach(path => {
      const link = this._document.createElement('link');

      link.setAttribute('rel', 'stylesheet');
      link.setAttribute('type', 'text/css');
      link.setAttribute('href', path);

      this.contentLink.push({
        isLoaded: false,
        path,
        link,
      });
    });

  }

  public propagate(): void {
    this.contentLink
      .filter((x) => !x.isLoaded)
      .forEach((x) => {
        this._document.head.appendChild(x.link);
        x.isLoaded = true;
      });
  }
}
