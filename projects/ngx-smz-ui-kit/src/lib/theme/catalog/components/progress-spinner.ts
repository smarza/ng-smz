import { SmzTokenGroup } from '../token.models';
import { color } from './helpers';

/**
 * Tokens de `ui-progress-spinner`. O tamanho padrão (`h-10 w-10`) fica fora daqui: o app o troca por classes no
 * hospedeiro (`class="h-12 w-12"`), e um utilitário de token no lugar passaria a vencer essas classes.
 */
export const PROGRESS_SPINNER_TOKENS = {
  color: color('{color.primary.default}', 'Cor do traço do indicador de carregamento circular.'),
} satisfies SmzTokenGroup;
