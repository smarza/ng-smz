import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens do módulo `smz-info-date` do `@ngx-smz/core`: as etiquetas "ATRASADO" e "NOVO" ao lado da data. */
export const INFO_DATE_TOKENS = {
  alert: {
    paddingX: dimension('10px', 'Padding horizontal da etiqueta ao lado da data.'),
    paddingY: dimension('2px', 'Padding vertical da etiqueta ao lado da data.'),
    radius: dimension('2px', 'Raio da etiqueta ao lado da data.'),
    fontSize: dimension('11px', 'Tamanho de fonte da etiqueta ao lado da data.'),
    due: {
      background: color('red', 'Fundo da etiqueta "ATRASADO" ao lado da data.'),
      color: color('#fff', 'Texto da etiqueta "ATRASADO" ao lado da data.'),
    },
    new: {
      background: color('#03a9f4', 'Fundo da etiqueta "NOVO" ao lado da data.'),
      color: color('#fff', 'Texto da etiqueta "NOVO" ao lado da data.'),
    },
  },
} satisfies SmzTokenGroup;
