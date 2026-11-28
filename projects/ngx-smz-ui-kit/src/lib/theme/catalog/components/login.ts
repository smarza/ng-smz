import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/**
 * Tokens da tela de login do `@ngx-smz/core` (`smz-ui-login`, montada pelo `SmzLoginBuilder` e usada pelas páginas
 * `login` e `superuser-login`). São os padrões de `styleClass.background` e `styleClass.card` do builder: o app que
 * chama `setBackground()` ou `setCard()` troca as classes inteiras e deixa de ler estes tokens.
 *
 * Campos e botões são os do formulário (`form.*`, `input.*`, `button.*`). O cartão não tem raio nem sombra hoje
 * (a classe `shadow-6` do template não existe em nenhuma folha), então não há token para eles.
 */
export const LOGIN_TOKENS = {
  page: {
    background: color('{color.primary.default}', 'Fundo da tela de login, atrás do cartão.'),
  },
  card: {
    background: color('{color.surface.2}', 'Fundo do cartão de login (logo, formulário e botões).'),
    maxWidth: dimension('28rem', 'Largura máxima do cartão de login a partir do ponto de quebra `md` (abaixo dele o cartão ocupa a largura toda).'),
  },
  logo: {
    width: dimension('40%', 'Largura do logo do cartão de login no tamanho padrão do builder (o antigo `medium`); `setLogoSize()` troca pela classe do tamanho escolhido.'),
  },
} satisfies SmzTokenGroup;
