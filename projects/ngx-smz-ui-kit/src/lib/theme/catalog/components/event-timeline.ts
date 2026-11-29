import { SmzTokenGroup } from '../token.models';
import { dimension } from './helpers';

/**
 * Tokens do módulo `smz-timeline` do `@ngx-smz/core` (`smz-ui-timeline`). O módulo só tem de seu o título:
 * a linha do tempo lê os tokens de `timeline`, cada evento os de `cardList` e os estilos do marcador vêm do app.
 */
export const EVENT_TIMELINE_TOKENS = {
  title: {
    fontSize: dimension('{text.xl}', 'Tamanho de fonte do título da linha do tempo de eventos.'),
    lineHeight: dimension('1.75rem', 'Altura de linha do título da linha do tempo de eventos.'),
  },
} satisfies SmzTokenGroup;
