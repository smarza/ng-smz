/*
 * Variáveis dos tokens `dynamicDialog.header.padding` e `dynamicDialog.footer.padding`. O fallback no estilo em linha
 * é o valor de `contentPadding` (dado do diálogo, não o padrão do catálogo): o nome fica em constante para o
 * `sync-token-css` não trocá-lo pelo padrão do catálogo.
 */
const HEADER_PADDING = '--smz-dynamic-dialog-header-padding';
const FOOTER_PADDING = '--smz-dynamic-dialog-footer-padding';

/** Estilos em linha das partes do diálogo do core a partir de `behaviors.contentPadding`. */
export interface SmzDialogPaddingStyles {
  headerStyle: Record<string, string>;
  contentStyle: Record<string, string>;
  footerStyle: Record<string, string>;
}

/**
 * Lados de um valor de `padding` em forma abreviada (`1em`, `1em 2em`, `1em 2em 3em`, `1em 2em 3em 4em`), na ordem
 * topo, direita, base, esquerda. Espaços dentro de parênteses (`calc(1em + 2px)`) não separam valores.
 */
export function smzPaddingSides(value: string): [string, string, string, string] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of value.trim()) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (/\s/.test(char) && depth === 0) {
      if (current !== '') parts.push(current);
      current = '';
      continue;
    }
    current += char;
  }
  if (current !== '') parts.push(current);

  const [top, right = top, bottom = top, left = right] = parts;

  return [top, right, bottom, left];
}

/**
 * Padding do cabeçalho, do conteúdo e do rodapé de um diálogo aberto pelo `SmzDialogsService` (smarza/ng-smz#160).
 *
 * `contentPadding` vale para o conteúdo, como sempre. No cabeçalho e no rodapé ele é só o padrão: o estilo em linha
 * lê a variável do token (`dynamicDialog.header.padding`, `dynamicDialog.footer.padding`) e cai em `contentPadding` quando
 * o app não o define. Os dois tokens são `$appDefinedOnly`: a variável só existe quando o app a define (tema, tema por
 * escopo, `setVariable`); com `base.rootFontSize` ou `base.scale` próprios o motor põe o padrão convertido em
 * `<variável>-default`, que o estilo em linha não lê. Sem token definido pelo app, o cabeçalho e o rodapé medem o mesmo que na 21.11.0 (cabeçalho com `contentPadding`
 * no topo e nas laterais e base 0; rodapé com topo 0); com o token no tema, ele manda em todos os lados do
 * cabeçalho, base incluída, e nas laterais e na base do rodapé (o topo do rodapé continua 0: o espaço acima dele é a
 * base do conteúdo; por isso o token do rodapé aceita um valor só).
 *
 * Sem `contentPadding` não há estilo em linha: valem as regras de `dialog.css`, com os mesmos tokens.
 */
export function smzDialogPaddingStyles(contentPadding: string | null | undefined): SmzDialogPaddingStyles {
  if (contentPadding == null || contentPadding.trim() === '') {
    return { headerStyle: {}, contentStyle: {}, footerStyle: {} };
  }

  const [top, right, bottom, left] = smzPaddingSides(contentPadding);
  const footer = (side: string): string => `var(${FOOTER_PADDING}, ${side})`;

  return {
    headerStyle: { 'padding': `var(${HEADER_PADDING}, ${top} ${right} 0 ${left})` },
    contentStyle: { 'padding': contentPadding },
    footerStyle: { 'padding': `0 ${footer(right)} ${footer(bottom)} ${footer(left)}` },
  };
}

