import { Inject, Injectable, DOCUMENT } from '@angular/core';

/** @deprecated Troca de tema por folha de estilo do PrimeNG, fora do contrato de tema do Design System (ADR 0001). Use o arquivo de tema (`defineSmzTheme`, `SmzThemeService`). Sai na 22.0. */
@Injectable({ providedIn: 'root' })
export class ThemeManagerService {
  private readonly document?: Document;
  private readonly contentLink: { isLoaded: boolean, path: string, link: HTMLLinkElement }[] = [];
  constructor(@Inject(DOCUMENT) document: Document) {
    this.document = document;
  }

  public createCss(...paths: string[]): void {

    paths.forEach(path => {
      const link = this.document.createElement('link');

      link.setAttribute('rel', 'stylesheet');
      link.setAttribute('type', 'text/css');
      link.setAttribute('href', path);

      this.contentLink.push({
        isLoaded: false,
        path,
        link,
      });
    });

    this.propagate();
  }

  private propagate(): void {
    this.contentLink
      .filter((x) => !x.isLoaded)
      .forEach((x) => {
        this.document.head.appendChild(x.link);
        x.isLoaded = true;
      });
  }
}
