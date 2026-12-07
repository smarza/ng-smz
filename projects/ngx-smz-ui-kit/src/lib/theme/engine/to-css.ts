import { SMZ_TOKENS, smzFindToken, smzTokenDefaultVar, smzTokenVarExpression } from '../catalog/catalog';
import { SmzCatalogToken, SmzDensity, SmzThemeMode } from '../catalog/token.models';
import { smzParseColor, smzToChannels } from './color';
import { SMZ_DEFAULT_THEME } from './define';
import { SMZ_THEME_MODES, SmzTheme } from './theme.models';

const REFERENCE = /\{([^{}]+)\}/g;
const MAX_DEPTH = 16;

/** Valor bruto de um token em um tema e modo: a sobrescrita do tema, ou o padrão do catálogo. */
export function smzRawTokenValue(theme: SmzTheme, item: SmzCatalogToken, mode: SmzThemeMode): string {
  const override = theme.overrides[item.path]?.[mode];
  if (override != null) return override;

  return typeof item.$value === 'string' ? item.$value : item.$value[mode];
}

/**
 * Valor literal de um token, com todas as referências resolvidas estaticamente (inclusive as de semânticos).
 * Serve para o que precisa do valor final fora do navegador: canais legados e contraste.
 */
export function smzLiteralTokenValue(theme: SmzTheme, path: string, mode: SmzThemeMode, depth: number = 0): string {
  const item = smzFindToken(path);
  if (item == null || depth > MAX_DEPTH) return '';

  return smzRawTokenValue(theme, item, mode).replace(REFERENCE, (_, reference: string) => smzLiteralTokenValue(theme, reference, mode, depth + 1));
}

/**
 * Valor CSS de um token: referência a primitivo vira o literal (primitivos não são variáveis CSS);
 * referência a semântico ou a componente vira `var(--…)`, para a cascata continuar valendo em runtime e em escopos
 * (a de componente leva o padrão do catálogo como fallback, porque o preset não a declara).
 */
function compile(theme: SmzTheme, item: SmzCatalogToken, mode: SmzThemeMode): string {
  return smzRawTokenValue(theme, item, mode).replace(REFERENCE, (_, reference: string) => {
    const target = smzFindToken(reference);
    if (target == null) return '';

    return target.layer === 'primitive' ? smzLiteralTokenValue(theme, reference, mode) : smzTokenVarExpression(target);
  });
}

const REM = /(-?\d*\.?\d+)rem\b/g;

function scaleDimension(value: string, factor: number): string {
  if (factor === 1) return value;

  return value.replace(REM, (_, amount: string) => `${Number((parseFloat(amount) * factor).toFixed(5))}rem`);
}

/** Fator aplicado às dimensões em `rem`: raiz diferente de 16px e escala do tema. */
export function smzDimensionFactor(theme: SmzTheme): number {
  return (16 / theme.base.rootFontSize) * theme.base.scale;
}

type Declarations = Record<string, string>;

interface Desired {
  light: Declarations;
  dark: Declarations;
  warnings: string[];
}

/**
 * Token de componente só vira declaração quando o tema o sobrescreve, ou quando é uma dimensão literal em `rem`
 * e o tema muda a escala: no resto dos casos vale o fallback embutido no utilitário.
 */
function declaresComponentToken(theme: SmzTheme, item: SmzCatalogToken, factor: number): boolean {
  if (theme.overrides[item.path] != null) return true;

  return factor !== 1 && scaled(item) && typeof item.$value === 'string' && /\drem\b/.test(item.$value);
}

/** Dimensão que acompanha a raiz do app e a escala do tema (`$unscaled` fica de fora: o tamanho da raiz em si). */
function scaled(item: SmzCatalogToken): boolean {
  return item.$type === 'dimension' && item.$unscaled !== true;
}

/** O que cada variável CSS deve valer em cada modo para um tema. */
function desired(theme: SmzTheme): Desired {
  const out: Desired = { light: {}, dark: {}, warnings: [] };
  const factor = smzDimensionFactor(theme);
  for (const item of SMZ_TOKENS) {
    if (item.layer === 'primitive') continue;
    if (item.layer === 'component' && !declaresComponentToken(theme, item, factor)) continue;
    // Token que só existe quando o app o define: o padrão convertido pela escala vai para `<variável>-default`.
    const name = item.$appDefinedOnly === true && theme.overrides[item.path] == null ? smzTokenDefaultVar(item) : item.cssVar;
    for (const mode of SMZ_THEME_MODES) {
      const compiled = scaled(item) ? scaleDimension(compile(theme, item, mode), factor) : compile(theme, item, mode);
      if (item.$legacyChannels == null) {
        out[mode][name] = compiled;
        continue;
      }
      const literal = smzParseColor(smzLiteralTokenValue(theme, item.path, mode));
      if (literal != null) out[mode][item.$legacyChannels] = smzToChannels(literal);
      else if (theme.overrides[item.path]?.[mode] != null) {
        out.warnings.push(`${item.path} (${mode}): "${compiled}" não é uma cor literal, então o alias em canais ${item.$legacyChannels} mantém o valor anterior.`);
      }
      // Cor opaca e literal: o token segue a variável em canais, que temas antigos também definem.
      out[mode][item.cssVar] = literal != null && literal.a === 1 ? `rgb(var(${item.$legacyChannels}))` : compiled;
    }
  }

  return out;
}

export interface SmzThemeCssBlocks {
  /** Declarações do bloco base (`:root`). */
  light: Declarations;
  /** Declarações do bloco do modo escuro. */
  dark: Declarations;
  /** Declarações por densidade (só no CSS completo do preset). */
  density: Partial<Record<SmzDensity, Declarations>>;
  warnings: string[];
}

function fullBlocks(theme: SmzTheme): SmzThemeCssBlocks {
  const want = desired(theme);
  const dark: Declarations = {};
  for (const [name, value] of Object.entries(want.dark)) if (want.light[name] !== value) dark[name] = value;
  const density: Partial<Record<SmzDensity, Declarations>> = {};
  const factor = smzDimensionFactor(theme);
  for (const item of SMZ_TOKENS) {
    for (const [level, value] of Object.entries(item.$density ?? {}) as [SmzDensity, string][]) {
      (density[level] ??= {})[item.cssVar] = scaleDimension(value, factor);
    }
  }

  return { light: want.light, dark, density, warnings: want.warnings };
}

let defaultBlocks: SmzThemeCssBlocks | null = null;

/**
 * Blocos de CSS de um tema.
 *
 * Com `full`, todas as variáveis (é como o CSS do preset padrão é gerado). Sem `full`, só o que difere do preset
 * padrão, considerando a cascata: o bloco escuro do preset tem especificidade maior que o bloco base do tema,
 * então um valor que o tema define para os dois modos precisa ser repetido no bloco escuro.
 */
export function smzThemeCssBlocks(theme: SmzTheme, options: { full?: boolean } = {}): SmzThemeCssBlocks {
  if (options.full) return fullBlocks(theme);
  const base = (defaultBlocks ??= fullBlocks(SMZ_DEFAULT_THEME));
  const want = desired(theme);
  const light: Declarations = {};
  const dark: Declarations = {};
  for (const [name, value] of Object.entries(want.light)) if (base.light[name] !== value) light[name] = value;
  for (const [name, value] of Object.entries(want.dark)) {
    const fallback = base.dark[name] ?? light[name] ?? base.light[name];
    if (fallback !== value) dark[name] = value;
  }
  const density: Partial<Record<SmzDensity, Declarations>> = {};
  if (smzDimensionFactor(theme) !== 1) Object.assign(density, fullBlocks(theme).density);

  return { light, dark, density, warnings: want.warnings };
}

const VAR_REFERENCE = /var\((--[\w-]+)/g;

/**
 * Em um escopo, uma variável declarada em `:root` com `var(--outra)` já chega resolvida ao contêiner: sobrescrever
 * `--outra` no escopo não a recalcula. Por isso o CSS de escopo redeclara também toda variável que depende,
 * direta ou indiretamente, de uma variável que o tema sobrescreve.
 */
function withDependents(emitted: Declarations, all: Declarations): Declarations {
  const out: Declarations = { ...emitted };
  for (let changed = true; changed;) {
    changed = false;
    for (const [name, value] of Object.entries(all)) {
      if (name in out) continue;
      if (Array.from(value.matchAll(VAR_REFERENCE)).some((match) => match[1] in out)) {
        out[name] = value;
        changed = true;
      }
    }
  }

  return out;
}

const block = (selector: string, declarations: Declarations): string => {
  const lines = Object.entries(declarations).map(([name, value]) => `  ${name}: ${value};`);

  return lines.length === 0 ? '' : `${selector} {\n${lines.join('\n')}\n}\n`;
};

/** Seletores do modo escuro: o atributo canônico e as classes aceitas por compatibilidade. */
export const SMZ_DARK_ROOT_SELECTORS = [':root[data-smz-mode=\'dark\']', ':root.app-dark', ':root.dark'];

export interface SmzThemeCssOptions {
  /** Emite todas as variáveis, e não só as que diferem do preset padrão. */
  full?: boolean;
  /** Seletor de escopo: aplica o tema a um contêiner em vez de `:root`. */
  scope?: string;
  /**
   * Só com `scope`: modo fixo do escopo (`smzThemeMode` da diretiva). O escopo passa a declarar os valores desse modo
   * em um bloco só, que vence o modo da raiz nos dois sentidos (escopo claro em app escuro e escopo escuro em app claro).
   */
  mode?: SmzThemeMode;
}

/**
 * Declarações de um escopo com modo fixo. Sem `full`, entra o que pode chegar da raiz com outro valor: toda variável
 * cujo valor muda entre os modos, o que o tema muda em relação ao preset padrão e, como em todo escopo, as variáveis
 * que dependem delas (uma `var(--…)` herdada da raiz chega resolvida no modo da raiz). O que vale igual nos dois
 * modos e o tema não muda continua vindo da raiz pela cascata, como no escopo sem modo.
 */
function fixedModeDeclarations(theme: SmzTheme, mode: SmzThemeMode, full: boolean): Declarations {
  const all = desired(theme);
  const own = all[mode];
  if (full) return { ...own };
  const other = all[mode === 'dark' ? 'light' : 'dark'];
  const changed = smzThemeCssBlocks(theme);
  const picked: Declarations = {};
  for (const [name, value] of Object.entries(own)) {
    if (other[name] !== value || name in changed.light || name in changed.dark) picked[name] = value;
  }

  return withDependents(picked, own);
}

/** CSS (variáveis `--smz-*`) de um tema. */
export function smzThemeToCss(theme: SmzTheme, options: SmzThemeCssOptions = {}): string {
  const blocks = smzThemeCssBlocks(theme, { full: options.full });
  const scope = options.scope;
  const density = (level: string): string => (scope == null ? `:root[data-smz-density='${level}']` : `${scope}[data-smz-density='${level}'], :root[data-smz-density='${level}'] ${scope}`);
  const densityBlocks = Object.entries(blocks.density).map(([level, declarations]) => block(density(level), declarations ?? {}));
  if (scope != null && options.mode != null) {
    return [block(scope, fixedModeDeclarations(theme, options.mode, options.full === true)), ...densityBlocks].filter(Boolean).join('\n');
  }
  if (scope != null && !options.full) {
    const all = desired(theme);
    blocks.light = withDependents(blocks.light, all.light);
    blocks.dark = withDependents({ ...blocks.dark }, all.dark);
    // No modo escuro do escopo, o que o bloco base do escopo redeclarou precisa voltar ao valor escuro.
    for (const name of Object.keys(blocks.light)) if (!(name in blocks.dark) && all.dark[name] !== blocks.light[name]) blocks.dark[name] = all.dark[name];
  }
  const base = scope ?? ':root';
  const dark = scope == null
    ? SMZ_DARK_ROOT_SELECTORS.join(',\n')
    : [...SMZ_DARK_ROOT_SELECTORS.map((root) => `${root} ${scope}`), `${scope}[data-smz-mode='dark']`].join(',\n');

  return [block(base, blocks.light), block(dark, blocks.dark), ...densityBlocks].filter(Boolean).join('\n');
}
