import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration } from './helpers';

/** Tokens de `ui-float-label` (aplicados ao `<label>` projetado). */
export const FLOAT_LABEL_TOKENS = {
  label: {
    color: color('{color.fg.subtle}', 'Cor do rótulo flutuante.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do rótulo flutuante em repouso, sobre o campo vazio.'),
    duration: duration('{duration.default}', 'Duração da transição do rótulo flutuante entre o repouso e a posição flutuada.'),
    floated: {
      fontSize: dimension('{text.xs}', 'Tamanho de fonte do rótulo flutuante quando flutua (campo em foco ou preenchido).'),
    },
  },
  on: {
    label: {
      background: color('{color.surface.1}', 'Fundo do rótulo que flutua sobre a borda do campo (variante `on`).'),
      paddingX: dimension('0.25rem', 'Padding horizontal do rótulo que flutua sobre a borda do campo (variante `on`).'),
    },
  },
} satisfies SmzTokenGroup;
