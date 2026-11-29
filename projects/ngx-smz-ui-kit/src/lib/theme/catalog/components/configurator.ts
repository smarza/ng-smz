import { SmzTokenGroup } from '../token.models';
import { dimension, fontWeight, shadow } from './helpers';

/**
 * Tokens do painel do configurador do `@ngx-smz/layout` (`app-configurator`: cor primária, superfície e modo do menu).
 * Fundo, borda, raio e cores de texto do painel leem direto os semânticos; aqui fica só o que não tem semântico igual.
 */
export const CONFIGURATOR_TOKENS = {
  offset: dimension('3.25rem', 'Distância do painel do configurador ao topo do botão que o abre.'),
  shadow: shadow('0px 3px 5px rgba(0,0,0,0.02), 0px 0px 2px rgba(0,0,0,0.05), 0px 1px 4px rgba(0,0,0,0.08)', 'Sombra do painel do configurador.'),
  label: {
    fontWeight: fontWeight('600', 'Peso da fonte dos rótulos das seções do configurador.'),
  },
} satisfies SmzTokenGroup;
