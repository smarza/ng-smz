import { signal, WritableSignal } from '@angular/core';
import { Footer } from '@ngx-smz/layout';
import { smzLayoutsConfig } from '../global/deprecated/smz-layouts.config';

/** Rodapé como no layout antigo: logotipo do app e texto livre (versão) à esquerda, marcas à direita. */
export const appFooter: WritableSignal<Footer> = signal<Footer>({
  leftLogoPath: {
    light: 'assets/images/logos/horizontal-light.svg',
    dark: 'assets/images/logos/horizontal-dark.svg'
  },
  // `(v<versão>) Tecgraf PUC-Rio | Petrobras`, montado a partir do package.json do workspace.
  leftSideText: smzLayoutsConfig.footer.leftSideText,
  rightSideImages: [
    'assets/images/logos/TecgrafAzulHorizontal.svg',
    'assets/images/logos/Principal_h_cor_RGB-no-margin.svg'
  ],
  // Antigo `.layout-footer img { max-width: 6.5em }`.
  rightSideImageStyleClass: 'max-w-[6.5em]'
});
