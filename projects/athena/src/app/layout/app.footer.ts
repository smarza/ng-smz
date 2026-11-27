import { signal, WritableSignal } from '@angular/core';
import { Footer } from '@ngx-smz/layout';

/** Rodapé como no layout antigo: logotipo do app e texto livre à esquerda, marcas à direita. */
export const appFooter: WritableSignal<Footer> = signal<Footer>({
  leftLogoPath: {
    light: 'assets/layout/app/horizontal-light.svg',
    dark: 'assets/layout/app/horizontal-dark.svg'
  },
  leftSideText: '(v11111) Tecgraf PUC-Rio | Petrobras',
  rightSideImages: [
    'assets/layout/company/TecgrafAzulHorizontal.svg',
    'assets/layout/company/Principal_h_cor_RGB-no-margin.svg'
  ],
  // Antigo `.layout-footer img { max-width: 10em }`.
  rightSideImageStyleClass: 'max-w-40'
});
