import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight, number } from './helpers';

/** Tokens de `smz-ui-dock` (`@ngx-smz/core`): barra fixa no rodapé com os diálogos minimizados. */
export const DOCK_TOKENS = {
  zIndex: number('50', 'Camada (z-index) da barra de diálogos minimizados.'),
  item: {
    width: dimension('4rem', 'Largura de cada item (ícone da janela minimizada) do dock.'),
  },
  label: {
    color: color('#000', 'Texto do rótulo sobre o ícone do item do dock.'),
    fontWeight: fontWeight('500', 'Peso da fonte do rótulo do item do dock.'),
  },
} satisfies SmzTokenGroup;
