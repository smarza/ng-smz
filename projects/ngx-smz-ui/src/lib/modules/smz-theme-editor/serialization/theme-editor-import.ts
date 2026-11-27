import { SMZ_THEME_MODES, SmzDensity, SmzThemeMode, SmzTokenLayer, smzFindToken } from '@ngx-smz/ui-kit';
import { SmzThemeEditorDraft, SmzThemeEditorIssue } from '../theme-editor.models';
import { SMZ_THEME_LAYER_KEYS, smzCloneDraft, smzEmptyDraft, smzScopeModes } from './theme-editor-draft';
import { SMZ_DTCG_MODES_EXTENSION, SMZ_DTCG_THEME_EXTENSION } from './theme-editor-export';
import { smzFindThemeCalls, smzParseTsObject, smzTsToPlain } from './theme-editor-ts-literal';
import { smzIsThemeMode, smzThemeEditorHasErrors, smzThemeEditorIssue, smzValidateTokenValue } from './theme-editor-validate';

/**
 * Formats the editor reads:
 * - `apply`: `{ name?, overrides: { '<path>': text | { light?, dark? } } }` (what `smz-theme apply` takes; also a `SmzTheme`);
 * - `definition`: the object of `defineSmzTheme({ primitive, semantic, components, base, density })`, as JSON or as
 *   the TypeScript source of a theme file;
 * - `dtcg`: Design Tokens groups with `$value`.
 */
export type SmzThemeImportFormat = 'apply' | 'definition' | 'dtcg';

export interface SmzThemeImportResult {
  /** Detected format, or `null` when the input could not be read at all. */
  format: SmzThemeImportFormat | null;
  /** The accepted part of the input. Empty when `blocked`. */
  draft: SmzThemeEditorDraft;
  name?: string;
  /** Number of tokens accepted. */
  imported: number;
  issues: SmzThemeEditorIssue[];
  /** `true` when an error refuses the whole input (warnings only discard the item they cite). */
  blocked: boolean;
}

type Bag = Record<string, unknown>;

const DENSITIES: SmzDensity[] = ['compact', 'normal', 'comfortable'];

const isBag = (value: unknown): value is Bag => value != null && typeof value === 'object' && !Array.isArray(value);

class Collector {
  public readonly draft: SmzThemeEditorDraft = smzEmptyDraft();
  public readonly issues: SmzThemeEditorIssue[] = [];
  public name: string | undefined;
  private readonly accepted = new Set<string>();

  public get imported(): number {
    return this.accepted.size;
  }

  /** Validates and stores one value. `expectedLayer` is the layer the input placed the token in, when it has layers. */
  public add(path: string, value: unknown, modes: readonly SmzThemeMode[], expectedLayer?: SmzTokenLayer): void {
    const item = smzFindToken(path);
    if (item != null && expectedLayer != null && item.layer !== expectedLayer) {
      this.issues.push(smzThemeEditorIssue('wrong-layer', `"${path}" é da camada ${item.layer}, não da camada ${expectedLayer}; foi descartado.`, { path, severity: 'warning' }));

      return;
    }
    const issues = smzValidateTokenValue(path, value, modes.length === 1 ? modes[0] : undefined);
    if (issues.length > 0) {
      this.issues.push(...issues);

      return;
    }
    const override = (this.draft.overrides[path] ??= {});
    for (const mode of item?.layer === 'primitive' ? smzScopeModes(path, 'both') : modes) override[mode] = String(value).trim();
    this.accepted.add(path);
  }

  public setName(value: unknown): void {
    if (value == null) return;
    if (typeof value === 'string') this.name = value;
    else this.issues.push(smzThemeEditorIssue('invalid-value-type', '"name" precisa ser texto; foi ignorado.', { severity: 'warning' }));
  }

  public setDensity(value: unknown): void {
    if (value == null) return;
    if (typeof value === 'string' && (DENSITIES as string[]).includes(value)) this.draft.density = value as SmzDensity;
    else this.issues.push(smzThemeEditorIssue('invalid-value', `Densidade inválida: ${JSON.stringify(value)}. Use compact, normal ou comfortable.`));
  }

  public setScale(value: unknown): void {
    if (value == null) return;
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) this.draft.scale = value;
    else this.issues.push(smzThemeEditorIssue('invalid-value', `Escala inválida: ${JSON.stringify(value)}. Use um número maior que zero.`));
  }

  public result(format: SmzThemeImportFormat | null): SmzThemeImportResult {
    const blocked = format == null || smzThemeEditorHasErrors(this.issues);

    return {
      format,
      draft: blocked ? smzEmptyDraft() : smzCloneDraft(this.draft),
      ...(this.name != null ? { name: this.name } : {}),
      imported: blocked ? 0 : this.imported,
      issues: this.issues,
      blocked,
    };
  }
}

function readApply(input: Bag, into: Collector): void {
  into.setName(input['name']);
  into.setDensity(input['density']);
  // A flattened `SmzTheme` carries `base.rootFontSize` too; only the scale belongs to the draft.
  if (isBag(input['base'])) into.setScale(input['base']['scale']);
  for (const [path, raw] of Object.entries(input['overrides'] as Bag)) {
    if (!isBag(raw)) {
      into.add(path, raw, SMZ_THEME_MODES);
      continue;
    }
    const modes = Object.keys(raw);
    const unknown = modes.filter((mode) => !smzIsThemeMode(mode));
    if (modes.length === 0 || unknown.length > 0) {
      into.issues.push(smzThemeEditorIssue('unknown-mode', `Valor inválido em "${path}": use um texto ou { "light"?: texto, "dark"?: texto }.`, { path }));
      continue;
    }
    for (const mode of modes as SmzThemeMode[]) into.add(path, raw[mode], [mode]);
  }
}

function readLayer(tree: unknown, layer: SmzTokenLayer, prefix: string, modes: readonly SmzThemeMode[], into: Collector): void {
  if (!isBag(tree)) return;
  for (const [key, node] of Object.entries(tree)) {
    if (prefix === '' && smzIsThemeMode(key)) {
      readLayer(node, layer, '', [key], into);
      continue;
    }
    const path = prefix === '' ? key : `${prefix}.${key}`;
    if (isBag(node)) readLayer(node, layer, path, modes, into);
    else if (node != null) into.add(path, node, modes, layer);
  }
}

function readDefinition(input: Bag, into: Collector): void {
  into.setName(input['name']);
  into.setDensity(input['density']);
  if (isBag(input['base'])) into.setScale(input['base']['scale']);
  for (const layer of Object.keys(SMZ_THEME_LAYER_KEYS) as SmzTokenLayer[]) {
    const tree = input[SMZ_THEME_LAYER_KEYS[layer]];
    if (tree != null && !isBag(tree)) into.issues.push(smzThemeEditorIssue('invalid-shape', `"${SMZ_THEME_LAYER_KEYS[layer]}" precisa ser um objeto.`));
    readLayer(tree, layer, '', SMZ_THEME_MODES, into);
  }
  if (input['defaults'] != null) {
    into.issues.push(smzThemeEditorIssue('unsupported', '"defaults" (props padrão de componente) não é editado aqui e foi ignorado.', { severity: 'warning' }));
  }
}

function readDtcg(group: Bag, prefix: string, into: Collector): void {
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$') || !isBag(node)) continue;
    const path = prefix === '' ? key : `${prefix}.${key}`;
    if (!('$value' in node)) {
      readDtcg(node, path, into);
      continue;
    }
    const extensions = isBag(node['$extensions']) ? node['$extensions'][SMZ_DTCG_MODES_EXTENSION] : undefined;
    if (!isBag(extensions)) {
      into.add(path, node['$value'], SMZ_THEME_MODES);
      continue;
    }
    for (const [mode, value] of Object.entries(extensions)) {
      if (smzIsThemeMode(mode)) into.add(path, value, [mode]);
      else into.issues.push(smzThemeEditorIssue('unknown-mode', `Modo desconhecido em "${path}": "${mode}".`, { path }));
    }
  }
}

const hasDtcgToken = (value: unknown): boolean => isBag(value) && ('$value' in value || Object.values(value).some(hasDtcgToken));

function detect(input: Bag): SmzThemeImportFormat | null {
  if (isBag(input['overrides'])) return 'apply';
  if (['primitive', 'semantic', 'components', 'base', 'density'].some((key) => key in input)) return 'definition';

  return hasDtcgToken(input) ? 'dtcg' : null;
}

/** Text of a theme file in TypeScript -> the object of its `defineSmzTheme({ … })` call. */
function parseThemeSource(source: string, into: Collector): Bag | null {
  const calls = smzFindThemeCalls(source);
  if (calls.length !== 1) {
    into.issues.push(smzThemeEditorIssue('invalid-shape', calls.length === 0
      ? 'O texto não é JSON nem tem uma chamada defineSmzTheme({ … }).'
      : 'O arquivo tem mais de uma chamada defineSmzTheme({ … }); importe uma de cada vez.'));

    return null;
  }
  const parsed = smzParseTsObject(source, calls[0]);
  if ('error' in parsed) {
    into.issues.push(smzThemeEditorIssue('unsupported', `Não foi possível ler o objeto de defineSmzTheme: ${parsed.error} (posição ${parsed.index}).`));

    return null;
  }
  const plain = smzTsToPlain(parsed.node, (path, text) => {
    into.issues.push(smzThemeEditorIssue('unsupported', `"${path.join('.')}" aponta para "${text}", que não é um valor literal; foi ignorado.`, { severity: 'warning' }));
  });

  return isBag(plain) ? plain : null;
}

/**
 * Reads a theme from text (JSON or the TypeScript source of a theme file) or from an object already in memory, and
 * validates every token against the catalog. Never throws.
 *
 * An unknown token is discarded with a warning and the rest is imported. A reference to a token that does not exist,
 * a value of the wrong type and an unreadable input are errors: the result comes back `blocked`, with an empty draft.
 */
export function smzImportTheme(input: unknown, format?: SmzThemeImportFormat): SmzThemeImportResult {
  const into = new Collector();
  let data: unknown = input;
  if (typeof input === 'string') {
    const text = input.trim();
    if (text === '') {
      into.issues.push(smzThemeEditorIssue('invalid-shape', 'Nada para importar: o texto está vazio.'));

      return into.result(null);
    }
    if (text.startsWith('{') || text.startsWith('[') || text.startsWith('"')) {
      try {
        data = JSON.parse(text) as unknown;
      }
      catch (error) {
        into.issues.push(smzThemeEditorIssue('invalid-json', `JSON inválido: ${error instanceof Error ? error.message : String(error)}. Nada foi alterado no rascunho.`));

        return into.result(null);
      }
    }
    else {
      data = parseThemeSource(text, into);
      if (data == null) return into.result(null);
    }
  }
  if (!isBag(data)) {
    into.issues.push(smzThemeEditorIssue('invalid-shape', 'O tema precisa ser um objeto: { "overrides": { … } }, o objeto de defineSmzTheme ou grupos de tokens DTCG.'));

    return into.result(null);
  }
  const detected = format ?? detect(data);
  if (detected == null || (detected === 'apply' && !isBag(data['overrides']))) {
    into.issues.push(smzThemeEditorIssue('invalid-shape', 'Formato não reconhecido: esperado { "overrides": { … } }, o objeto de defineSmzTheme ou grupos de tokens DTCG ($value).'));

    return into.result(null);
  }
  if (detected === 'apply') readApply(data, into);
  else if (detected === 'definition') readDefinition(data, into);
  else {
    const theme = isBag(data['$extensions']) ? data['$extensions'][SMZ_DTCG_THEME_EXTENSION] : undefined;
    if (isBag(theme)) {
      into.setName(theme['name']);
      into.setDensity(theme['density']);
      into.setScale(theme['scale']);
    }
    readDtcg(data, '', into);
  }

  return into.result(detected);
}
