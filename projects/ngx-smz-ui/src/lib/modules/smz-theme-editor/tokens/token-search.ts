import { SmzCatalogToken } from '@ngx-smz/ui-kit';

/** Why a token matched the search: its path, the component it styles, or its value (raw or resolved). */
export type SmzTokenSearchReason = 'path' | 'component' | 'value';

export interface SmzTokenSearchMatch {
  token: SmzCatalogToken;
  reason: SmzTokenSearchReason;
}

export interface SmzTokenSearchResult {
  /** The query as used for matching: trimmed and in lower case. Empty when there is nothing to search. */
  query: string;
  matches: SmzTokenSearchMatch[];
  counts: Record<SmzTokenSearchReason, number>;
}

/** A piece of text, marked when it is the part that matched the query. */
export interface SmzTokenHighlightPart {
  text: string;
  hit: boolean;
}

export const SMZ_TOKEN_SEARCH_REASON_LABELS: Record<SmzTokenSearchReason, string> = {
  path: 'caminho',
  component: 'componente',
  value: 'valor',
};

export function smzNormalizeTokenQuery(query: string): string {
  return query.trim().toLowerCase();
}

const kebab = (text: string): string => text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** Component names a query is compared with: the group of a component token (`selectButton`, `select-button`) and `$components`. */
function componentNames(token: SmzCatalogToken): string[] {
  const names = (token.$components ?? []).map((name) => name.toLowerCase());
  if (token.layer === 'component') {
    const group = token.path.split('.')[0];
    names.push(group.toLowerCase(), kebab(group));
  }

  return names;
}

/**
 * Reason a token matches the query, or `null`. Order: component (a component token whose component name has the
 * query), path, component by `$components` (a semantic token that lists the component), value.
 * `valuesOf` gives the texts to look into (raw and resolved value in each mode) and is only called when needed.
 */
export function smzTokenSearchReason(token: SmzCatalogToken, query: string, valuesOf: (token: SmzCatalogToken) => readonly string[]): SmzTokenSearchReason | null {
  if (query === '') return null;
  if (token.path.toLowerCase().includes(query)) {
    return token.layer === 'component' && componentNames(token).some((name) => name.includes(query)) ? 'component' : 'path';
  }
  if (componentNames(token).some((name) => name.includes(query))) return 'component';
  if (valuesOf(token).some((value) => value.toLowerCase().includes(query))) return 'value';

  return null;
}

/** Searches the catalog by path, component and value. An empty query matches nothing. */
export function smzSearchTokens(tokens: readonly SmzCatalogToken[], rawQuery: string, valuesOf: (token: SmzCatalogToken) => readonly string[]): SmzTokenSearchResult {
  const query = smzNormalizeTokenQuery(rawQuery);
  const counts: Record<SmzTokenSearchReason, number> = { path: 0, component: 0, value: 0 };
  const matches: SmzTokenSearchMatch[] = [];
  if (query === '') return { query, matches, counts };
  for (const token of tokens) {
    const reason = smzTokenSearchReason(token, query, valuesOf);
    if (reason != null) {
      matches.push({ token, reason });
      counts[reason] += 1;
    }
  }

  return { query, matches, counts };
}

/** Splits a text around the first occurrence of the query (case-insensitive), to highlight it. */
export function smzHighlightToken(text: string, query: string): SmzTokenHighlightPart[] {
  const index = query === '' ? -1 : text.toLowerCase().indexOf(query);
  if (index < 0) return [{ text, hit: false }];

  return [
    { text: text.slice(0, index), hit: false },
    { text: text.slice(index, index + query.length), hit: true },
    { text: text.slice(index + query.length), hit: false },
  ].filter((part) => part.text !== '');
}

/** Summary line of the results: "12 tokens · 7 por caminho, 3 por componente, 2 por valor". */
export function smzTokenSearchSummary(result: Pick<SmzTokenSearchResult, 'matches' | 'counts'>): string {
  const total = result.matches.length;

  return `${total} ${total === 1 ? 'token' : 'tokens'} · ${result.counts.path} por caminho, ${result.counts.component} por componente, ${result.counts.value} por valor`;
}
