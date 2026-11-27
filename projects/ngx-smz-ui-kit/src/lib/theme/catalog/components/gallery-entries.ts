/**
 * Entradas da galeria de referência que mostram cada grupo de tokens de componente, quando o id da entrada não é
 * o próprio nome do grupo. É o caso dos módulos do `@ngx-smz/core` e da casca do `@ngx-smz/layout`:
 * os tokens `table.*` aparecem nas entradas `smz-tables` e `easy-table`.
 *
 * Chave: nome do grupo em kebab-case (`dynamic-dialog`). Usado pelo teste de efeito por token, pelo editor de tema
 * (preview do componente) e pela documentação.
 */
export const SMZ_TOKEN_GALLERY_ENTRIES: Record<string, string[]> = {};
