/**
 * Modelo do catálogo de tokens do Design System SMZ.
 *
 * Este diretório é dado puro, sem dependência de Angular nem de DOM: é lido pelo motor de tema em runtime e,
 * em Node, pelo gerador (`scripts/build-design-tokens.mjs`) que produz o CSS padrão, as entradas do preset
 * Tailwind, o catálogo JSON, o JSON Schema e os tipos do arquivo de tema.
 */

export type SmzTokenLayer = 'primitive' | 'semantic' | 'component';

export type SmzTokenType =
  | 'color'
  | 'dimension'
  | 'fontFamily'
  | 'fontWeight'
  | 'number'
  | 'shadow'
  | 'duration'
  | 'string';

export type SmzThemeMode = 'light' | 'dark';

export type SmzDensity = 'compact' | 'normal' | 'comfortable';

/** Valor por modo. Um token sem variação por modo usa uma string só. */
export interface SmzModeValue {
  light: string;
  dark: string;
}

/** Chave do `theme.extend` do Tailwind em que o utilitário do token é registrado. */
export type SmzTailwindThemeKey =
  | 'colors'
  | 'backgroundColor'
  | 'textColor'
  | 'borderColor'
  | 'ringColor'
  | 'outlineColor'
  | 'fill'
  | 'stroke'
  | 'fontFamily'
  | 'fontSize'
  | 'fontWeight'
  | 'lineHeight'
  | 'height'
  | 'minHeight'
  | 'maxHeight'
  | 'width'
  | 'minWidth'
  | 'maxWidth'
  | 'size'
  | 'padding'
  | 'margin'
  | 'inset'
  | 'gap'
  | 'borderRadius'
  | 'borderWidth'
  | 'ringWidth'
  | 'boxShadow'
  | 'opacity'
  | 'transitionDuration'
  | 'zIndex';

export interface SmzTokenUtility {
  key: SmzTailwindThemeKey;
  /** Nome no Tailwind: `{ key: 'colors', name: 'ui-primary' }` gera `bg-ui-primary`, `text-ui-primary`… */
  name: string;
}

/**
 * Definição de um token (folha do catálogo). Os campos seguem a convenção `$` do formato W3C Design Tokens.
 *
 * `$value` é um valor CSS literal ou contém referências `{caminho.do.token}` a tokens da mesma camada ou da
 * anterior. Referência a primitivo é resolvida na geração; referência a semântico ou a componente vira `var(--…)`.
 */
export interface SmzTokenDefinition {
  $type: SmzTokenType;
  $value: string | SmzModeValue;
  $description: string;
  /** Nome da variável CSS quando difere do derivado do caminho (preserva os `--smz-*` anteriores ao contrato). */
  $cssVar?: string;
  /**
   * Só para cor: variável legada em canais RGB (`37 99 235`) mantida em sincronia com o token.
   * No preset padrão o token é definido a partir dela, para que temas antigos (`theme.css`) continuem valendo.
   */
  $legacyChannels?: string;
  /** Valores por densidade; `normal` é o próprio `$value`. */
  $density?: Partial<Record<Exclude<SmzDensity, 'normal'>, string>>;
  /** Utilitários Tailwind que expõem o token. */
  $utilities?: SmzTokenUtility[];
  /** Caminho do token de fundo com o qual esta cor de texto precisa ter contraste WCAG AA. */
  $contrast?: string;
  /** Componentes que o token afeta (para o catálogo, a busca do editor e as receitas). */
  $components?: string[];
  /**
   * Só para dimensão: o valor não passa pela conversão de `base.rootFontSize` e `base.scale` (um `rem` do token sai
   * como está). Serve para o tamanho da raiz do documento, em que `rem` é relativo ao tamanho inicial do navegador e
   * não à raiz do app: converter o valor aplicaria a raiz duas vezes.
   */
  $unscaled?: boolean;
  /**
   * Só para token de componente: a variável do token só existe quando o app a define (arquivo de tema, tema por
   * escopo, `setVariable`). O padrão convertido por `base.rootFontSize` e `base.scale` vai para a variável
   * `<variável>-default`, lida no fallback (`var(--smz-x, var(--smz-x-default, <padrão>))`). Serve para quem precisa
   * distinguir o valor do app do padrão: o diálogo do core deixa o token vencer `contentPadding` só quando o app o
   * definiu (smarza/ng-smz#160).
   */
  $appDefinedOnly?: boolean;
  /** Token mantido por compatibilidade: mensagem com o substituto. */
  $deprecated?: string;
}

/** Árvore do catálogo: grupos aninhados até as definições. */
export interface SmzTokenGroup {
  [key: string]: SmzTokenGroup | SmzTokenDefinition;
}

/** Token já achatado, com caminho, camada e nome de variável resolvidos. */
export interface SmzCatalogToken extends SmzTokenDefinition {
  path: string;
  layer: SmzTokenLayer;
  cssVar: string;
}

export function smzIsTokenDefinition(node: SmzTokenGroup | SmzTokenDefinition): node is SmzTokenDefinition {
  return typeof (node as SmzTokenDefinition).$type === 'string' && '$value' in node;
}

type TokenExtras = Omit<SmzTokenDefinition, '$type' | '$value' | '$description'>;

/** Atalho para declarar um token: `token('color', '{blue.600}', 'Cor primária')`. */
export function token(
  $type: SmzTokenType,
  $value: string | SmzModeValue,
  $description: string,
  extras: TokenExtras = {},
): SmzTokenDefinition {
  return { $type, $value, $description, ...extras };
}
