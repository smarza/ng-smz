import { SMZ_TOKENS, smzTokenDefaultVar } from '../catalog/catalog';
import { SmzThemeMode } from '../catalog/token.models';
import { smzParseColor } from '../engine/color';
import { SMZ_DEFAULT_THEME } from '../engine/define';
import { SMZ_THEME_MODES, SmzTheme } from '../engine/theme.models';
import { smzLiteralTokenValue } from '../engine/to-css';
import { SMZ_LEGACY_CHANNELS_PREFIX, SMZ_LEGACY_SELECTORS, SMZ_LEGACY_VARIABLES, SmzLegacySelector } from '../generated/migration-map';

/** O que o relatório lê de uma regra CSS (subconjunto de `CSSRule`, para o teste usar objetos simples). */
export interface SmzCssRuleLike {
  readonly selectorText?: string;
  readonly style?: { readonly cssText: string };
  readonly cssRules?: ArrayLike<SmzCssRuleLike>;
}

/** O que o relatório lê de uma folha de estilo (subconjunto de `CSSStyleSheet`). Ler `cssRules` pode lançar (outra origem). */
export interface SmzStyleSheetLike {
  readonly ownerNode?: unknown;
  readonly cssRules: ArrayLike<SmzCssRuleLike>;
}

export interface SmzLegacyVariableUse {
  name: string;
  /** Caminho do token que substitui a variável. */
  token: string;
  /** Um seletor em que ela aparece. */
  selector: string;
  count: number;
}

export interface SmzLegacySelectorUse {
  selector: string;
  property: string;
  tokens: readonly string[];
}

export interface SmzLegacyUsage {
  /** Variáveis legadas (e `--smz-color-*`) que o CSS do app define com valor próprio. */
  defined: SmzLegacyVariableUse[];
  /** Variáveis legadas lidas com `var(...)` em alguma regra. */
  read: SmzLegacyVariableUse[];
  /** Variáveis `--smz-*` definidas que não existem no catálogo. */
  unknown: string[];
  /** Regras que sobrescrevem seletores internos das libs com um valor que não vem de token. */
  selectors: SmzLegacySelectorUse[];
}

export interface SmzLegacyScanOptions {
  /** Diz se o valor dado a uma variável legada é o que as próprias libs (ou o tema aplicado) definem. */
  isExpectedValue: (name: string, token: string, value: string) => boolean;
  /** Variáveis `--smz-*` do catálogo. */
  knownVariables: ReadonlySet<string>;
  /** Folhas a pular (a do próprio tema, por exemplo). */
  skipSheet?: (sheet: SmzStyleSheetLike) => boolean;
}

/** Valores fixos que `legacy-layout.scss` dá a aliases cujo token tem outro padrão; não são redefinição do app. */
const LIB_VALUES: Readonly<Record<string, string>> = { '--border-radius': '6px' };

const TOKEN_VARIABLE = 'var(--smz-';
const STATE = /:(hover|focus-visible|focus-within|focus|active|disabled|checked)(?![\w-])|\.p-(highlight|focus|disabled)(?![\w-])/g;
/** Só regras cujo seletor cita um destes trechos podem casar com a lista de seletores (corte barato antes das regex). */
const SELECTOR_HINT = /\.p-|\.layout-|\.topbar|\.card|smz|\.input__|\.badge-color/;

/**
 * Regras das próprias libs que casam com a lista e ainda não leem token: o modo `xs` da tabela, a barra horizontal da
 * casca, `smz-contents.scss` e as folhas congeladas `smz-theme-<cor>.scss`. Não são sobrescritas do app.
 */
const LIB_RULES: readonly RegExp[] = [
  /^\.p-datatable-smz-ui-table\.p-datatable-xs /,
  // A folha do palco da galeria (`gallery-stage.scss`) repete a casca sob `[data-smz-gallery-layout-stage]`.
  /^(\[data-smz-gallery-layout-stage\] )?\.layout-sidebar\.layout-sidebar-horizontal$/,
  /^(\[data-smz-gallery-layout-stage\] )?\.layout-wrapper \.layout-(topbar|footer)$/,
  /^(\[data-smz-gallery-layout-stage\] )?\.layout-(sidebar|topbar|menu)-[a-z]+ \.layout-/,
  /^\.card$/,
];

let tokenVariables: Map<string, string> | undefined;

/** Variável CSS (`--smz-table-footer-border-color`) do caminho de um token (`table.footer.borderColor`). */
function tokenVariable(path: string): string | undefined {
  tokenVariables ??= new Map(SMZ_TOKENS.map((item) => [item.path, item.cssVar]));

  return tokenVariables.get(path);
}

/**
 * A regra já lê, em alguma declaração, a variável de um dos tokens que o aviso recomendaria: é a regra da própria lib
 * que aplica esse token (`.p-datatable-tfoot > tr > td` com `border-top: … var(--smz-table-footer-border-color)` e
 * `border-bottom: 0`), não uma sobrescrita do app. Não depende de onde a folha está no bundle do consumidor; a mesma
 * regra escrita pelo app com valor fixo não lê a variável e continua sendo acusada (smarza/ng-smz#161).
 */
function readsRecommendedToken(cssText: string, tokens: readonly string[]): boolean {
  return tokens.some((path) => {
    const variable = tokenVariable(path);

    return variable != null && cssText.includes(`var(${variable}`);
  });
}

const escape = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const fragmentPatterns = new Map<string, RegExp[]>();

function fragmentMatches(selector: string, fragment: string): boolean {
  let patterns = fragmentPatterns.get(fragment);
  if (patterns == null) {
    patterns = fragment.split('|').map((option) => {
      if (option.startsWith(':')) return new RegExp(escape(option));
      if (option.startsWith('.') || option.startsWith('#')) return new RegExp(`${escape(option)}(?![\\w-])`);

      return new RegExp(`(^|[\\s>+~,(])${escape(option)}(?![\\w-])`);
    });
    fragmentPatterns.set(fragment, patterns);
  }

  return patterns.some((pattern) => pattern.test(selector));
}

function splitTopLevel(text: string, separator: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of text) {
    if (char === '(' || char === '[') depth += 1;
    else if (char === ')' || char === ']') depth -= 1;
    if (depth === 0 && char === separator) {
      parts.push(current);
      current = '';
    }
    else current += char;
  }
  parts.push(current);

  return parts.map((part) => part.trim()).filter((part) => part !== '');
}

function subjectOf(selector: string): string {
  let depth = 0;
  let start = 0;
  for (let index = 0; index < selector.length; index += 1) {
    const char = selector[index];
    if (char === '(' || char === '[') depth += 1;
    else if (char === ')' || char === ']') depth -= 1;
    else if (depth === 0 && /[\s>+~]/.test(char)) start = index + 1;
  }

  return selector.slice(start);
}

/** Propriedade canônica da lista de seletores: `background-color` -> `background`, `border-top` -> `border-color`. */
export function smzCanonicalCssProperty(property: string): string {
  if (property === 'background-color') return 'background';
  if (/^border(-(top|right|bottom|left|inline|block)(-(start|end))?)?(-color)?$/.test(property)) return 'border-color';
  if (property.startsWith('padding-')) return 'padding';
  if (property === 'min-width') return 'width';

  return property;
}

/**
 * Entradas da lista que casam com um seletor e uma propriedade. Mesma regra do CLI (`bin/smz-theme-migrate.mjs`):
 * todos os fragmentos no seletor, ao menos um no elemento estilizado, estado só com entrada do mesmo estado, e ficam
 * as mais específicas.
 */
export function smzMatchLegacySelectors(selector: string, property: string, entries: readonly SmzLegacySelector[] = SMZ_LEGACY_SELECTORS): SmzLegacySelector[] {
  const canonical = smzCanonicalCssProperty(property);
  const found: SmzLegacySelector[] = [];
  for (const part of splitTopLevel(selector, ',')) {
    const subject = subjectOf(part);
    const states = subject.match(STATE) ?? [];
    for (const entry of entries) {
      if (entry.property !== canonical || found.includes(entry)) continue;
      if (states.some((state) => !entry.match.includes(state))) continue;
      if (entry.match.every((fragment) => fragmentMatches(part, fragment)) && entry.match.some((fragment) => fragmentMatches(subject, fragment))) found.push(entry);
    }
  }
  const best = Math.max(0, ...found.map((entry) => entry.match.length));

  return found.filter((entry) => entry.match.length === best);
}

interface Declaration {
  property: string;
  value: string;
}

function declarations(cssText: string): Declaration[] {
  const out: Declaration[] = [];
  for (const chunk of splitTopLevel(cssText, ';')) {
    const colon = chunk.indexOf(':');
    if (colon <= 0) continue;
    out.push({ property: chunk.slice(0, colon).trim(), value: chunk.slice(colon + 1).replace(/\s*!important\s*$/i, '').trim() });
  }

  return out;
}

/**
 * Percorre as folhas de estilo uma vez e relata o que ainda usa o vocabulário anterior ao contrato de tema.
 * Função pura sobre objetos no formato do CSSOM; folhas que não podem ser lidas (outra origem) são puladas.
 */
export function smzScanLegacyUsage(sheets: ArrayLike<SmzStyleSheetLike>, options: SmzLegacyScanOptions): SmzLegacyUsage {
  const defined = new Map<string, SmzLegacyVariableUse>();
  const read = new Map<string, SmzLegacyVariableUse>();
  const unknown = new Set<string>();
  const selectors = new Map<string, SmzLegacySelectorUse>();
  const bump = (into: Map<string, SmzLegacyVariableUse>, name: string, selector: string): void => {
    const entry = into.get(name);
    if (entry != null) entry.count += 1;
    else into.set(name, { name, token: SMZ_LEGACY_VARIABLES[name], selector, count: 1 });
  };

  const visit = (rules: ArrayLike<SmzCssRuleLike>): void => {
    for (let index = 0; index < rules.length; index += 1) {
      const rule = rules[index];
      if (rule.cssRules != null && rule.cssRules.length > 0) visit(rule.cssRules);
      const selector = rule.selectorText;
      const cssText = rule.style?.cssText;
      if (selector == null || cssText == null || cssText === '') continue;
      const hasVariables = cssText.includes('--');
      const mayOverride = SELECTOR_HINT.test(selector) && !LIB_RULES.some((pattern) => pattern.test(selector));
      if (!hasVariables && !mayOverride) continue;

      for (const { property, value } of declarations(cssText)) {
        if (property.startsWith('--')) {
          const token = SMZ_LEGACY_VARIABLES[property];
          if (token != null) {
            if (!options.isExpectedValue(property, token, value)) bump(defined, property, selector);
          }
          else if (property.startsWith('--smz-') && !options.knownVariables.has(property)) unknown.add(property);
        }
        // Valor vazio: longhand de um atalho com `var()` (`border: 1px solid var(--smz-…)` seguido de `border-width`),
        // que o CSSOM não mostra. Um valor fixo do app sempre aparece aqui (smarza/ng-smz#161).
        else if (mayOverride && value !== '' && !value.includes(TOKEN_VARIABLE)) {
          for (const entry of smzMatchLegacySelectors(selector, property)) {
            if (readsRecommendedToken(cssText, entry.tokens)) continue;
            const key = `${selector}|${entry.property}`;
            if (!selectors.has(key)) selectors.set(key, { selector, property: entry.property, tokens: entry.tokens });
          }
        }
        if (hasVariables && value.includes('var(--')) {
          for (const match of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
            const name = match[1];
            // `--smz-color-*` continua sendo lida pelas próprias libs (`rgb(var(--smz-color-primary))`): só a definição conta.
            if (SMZ_LEGACY_VARIABLES[name] != null && !name.startsWith(SMZ_LEGACY_CHANNELS_PREFIX) && !property.startsWith('--')) bump(read, name, selector);
          }
        }
      }
    }
  };

  for (let index = 0; index < sheets.length; index += 1) {
    const sheet = sheets[index];
    if (options.skipSheet?.(sheet) === true) continue;
    try {
      visit(sheet.cssRules);
    }
    catch {
      // Folha de outra origem: o navegador não deixa ler as regras.
    }
  }

  return { defined: [...defined.values()], read: [...read.values()], unknown: [...unknown], selectors: [...selectors.values()] };
}

const MAX_ITEMS = 12;

function list<T>(items: T[], format: (item: T) => string): string {
  const shown = items.slice(0, MAX_ITEMS).map((item) => `\n  - ${format(item)}`).join('');

  return items.length > MAX_ITEMS ? `${shown}\n  - … e mais ${items.length - MAX_ITEMS}` : shown;
}

/** Mensagens do relatório, uma por assunto. Vazio quando não há nada a relatar. */
export function smzLegacyUsageMessages(usage: SmzLegacyUsage): string[] {
  const messages: string[] = [];
  if (usage.defined.length > 0) {
    const items = list(usage.defined, (item) => `${item.name} em "${item.selector}" -> ${item.token}`);
    messages.push(`O CSS do app define ${usage.defined.length} variável(is) do vocabulário antigo. Passe os valores para o arquivo de tema (\`smz-theme migrate <theme.css>\`):${items}`);
  }
  if (usage.read.length > 0) {
    const items = list(usage.read, (item) => `${item.name} (${item.count}x, por exemplo em "${item.selector}") -> {${item.token}}`);
    const hint = 'Troque pelo token (`smz-theme migrate --overrides <folha>` lista os substitutos). Os layouts legados do core e algumas folhas opcionais do core também as leem';
    messages.push(`Há regras CSS lendo ${usage.read.length} variável(is) legada(s), que saem na 22.0. ${hint}:${items}`);
  }
  if (usage.selectors.length > 0) {
    const items = list(usage.selectors, (item) => `"${item.selector}" { ${item.property} } -> ${item.tokens.join(', ')}`);
    messages.push(`Há ${usage.selectors.length} regra(s) sobrescrevendo seletores internos das libs, que não são API. Use os tokens do arquivo de tema:${items}`);
  }
  if (usage.unknown.length > 0) {
    messages.push(`Variáveis --smz-* definidas que não existem no catálogo de tokens (nenhum componente as lê): ${usage.unknown.slice(0, MAX_ITEMS).join(', ')}${usage.unknown.length > MAX_ITEMS ? '…' : ''}`);
  }

  return messages;
}

const normalize = (value: string): string => value.trim().toLowerCase().replace(/\s+/g, ' ');

/** Valor esperado de uma variável legada: lê um token (`var(--smz-…)`) ou é igual ao valor do token no tema ou no preset padrão. */
export function smzIsExpectedLegacyValue(theme: SmzTheme, name: string, token: string, value: string): boolean {
  if (value.includes(TOKEN_VARIABLE) || value.includes('var(--focus-ring')) return true;
  if (LIB_VALUES[name] != null && normalize(LIB_VALUES[name]) === normalize(value)) return true;
  const color = smzParseColor(value);
  for (const candidate of theme === SMZ_DEFAULT_THEME ? [theme] : [theme, SMZ_DEFAULT_THEME]) {
    for (const mode of SMZ_THEME_MODES as SmzThemeMode[]) {
      const literal = smzLiteralTokenValue(candidate, token, mode);
      if (normalize(literal) === normalize(value)) return true;
      const expected = color != null ? smzParseColor(literal) : null;
      if (color != null && expected != null && color.r === expected.r && color.g === expected.g && color.b === expected.b && color.a === expected.a) return true;
    }
  }

  return false;
}

let knownVariables: Set<string> | undefined;

function catalogVariables(): Set<string> {
  knownVariables ??= new Set(SMZ_TOKENS.flatMap((item) => [
    item.cssVar,
    ...(item.$legacyChannels != null ? [item.$legacyChannels] : []),
    ...(item.$appDefinedOnly === true ? [smzTokenDefaultVar(item)] : []),
  ]));

  return knownVariables;
}

/** Documentos que já receberam o relatório: ele sai uma vez por página. */
const reported = new WeakSet<object>();

/**
 * Agenda o relatório de uso legado para depois da primeira renderização, uma vez por documento. Só para modo de
 * desenvolvimento: quem chama (`SmzThemeService.setTheme`) confere `isDevMode()`.
 */
export function smzScheduleLegacyUsageReport(document: Document, theme: () => SmzTheme, skipStyleId: string): void {
  const view = document.defaultView;
  if (view == null || reported.has(document)) return;
  reported.add(document);
  const run = (): void => {
    try {
      const current = theme();
      const usage = smzScanLegacyUsage(document.styleSheets as unknown as ArrayLike<SmzStyleSheetLike>, {
        isExpectedValue: (name, token, value) => smzIsExpectedLegacyValue(current, name, token, value),
        knownVariables: catalogVariables(),
        skipSheet: (sheet) => (sheet.ownerNode as { id?: string } | null | undefined)?.id === skipStyleId,
      });
      // eslint-disable-next-line no-console
      for (const message of smzLegacyUsageMessages(usage)) console.warn(`[smz-theme] ${message}`);
    }
    catch {
      // O relatório é uma ajuda de desenvolvimento: nunca quebra o app.
    }
  };
  if (typeof view.requestIdleCallback === 'function') view.requestIdleCallback(run, { timeout: 5000 });
  else view.setTimeout(run, 1500);
}
