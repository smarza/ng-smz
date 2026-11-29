import { SMZ_TOKENS, smzFindToken } from '../catalog/catalog';
import { SmzThemeMode, SmzTokenLayer } from '../catalog/token.models';
import { SMZ_THEME_MODES, SmzComponentDefaults, SmzTheme, SmzThemeDefinition, SmzTokenOverride } from './theme.models';

const REFERENCE = /\{([^{}]+)\}/g;

/** Caminhos referenciados por um valor: `'color-mix(in srgb, {color.primary.default} 10%, transparent)'`. */
export function smzTokenReferences(value: string): string[] {
  return Array.from(value.matchAll(REFERENCE), (match) => match[1]);
}

interface Tree {
  [key: string]: unknown;
}

const MODE_KEYS = new Set<string>(SMZ_THEME_MODES);

/**
 * Achata uma camada do tema em `into`. Primeiro a raiz da camada (vale nos dois modos), depois os blocos `light` e
 * `dark`, qualquer que seja a ordem das chaves no objeto: dentro de uma definição, o valor de um modo vence o valor
 * da raiz da camada naquele modo.
 */
function collect(tree: Tree | undefined, layer: SmzTokenLayer, into: Record<string, SmzTokenOverride>, problems: string[]): void {
  const entries = Object.entries(tree ?? {});
  walk(entries.filter(([key]) => !MODE_KEYS.has(key)), layer, '', SMZ_THEME_MODES, into, problems);
  for (const mode of SMZ_THEME_MODES) {
    const node = tree?.[mode];
    if (node != null && typeof node === 'object') walk(Object.entries(node as Tree), layer, '', [mode], into, problems);
    else if (node != null) problems.push(`"${mode}" na camada ${layer} precisa ser um objeto de tokens`);
  }
}

function walk(entries: [string, unknown][], layer: SmzTokenLayer, prefix: string, modes: readonly SmzThemeMode[], into: Record<string, SmzTokenOverride>, problems: string[]): void {
  for (const [key, node] of entries) {
    const path = prefix === '' ? key : `${prefix}.${key}`;
    if (node != null && typeof node === 'object') {
      walk(Object.entries(node as Tree), layer, path, modes, into, problems);
      continue;
    }
    if (node == null) continue;
    const target = smzFindToken(path);
    if (target == null || target.layer !== layer) {
      problems.push(`token desconhecido na camada ${layer}: "${path}"`);
      continue;
    }
    const value = String(node);
    const entry = (into[path] ??= {});
    for (const mode of modes) entry[mode] = value;
  }
}

function checkReferences(overrides: Record<string, SmzTokenOverride>, problems: string[]): void {
  const layerOrder: Record<SmzTokenLayer, number> = { primitive: 0, semantic: 1, component: 2 };
  for (const [path, override] of Object.entries(overrides)) {
    const owner = smzFindToken(path);
    if (owner == null) continue;
    for (const value of Object.values(override)) {
      for (const reference of smzTokenReferences(value ?? '')) {
        const target = smzFindToken(reference);
        if (target == null) problems.push(`"${path}" referencia um token que não existe: "{${reference}}"`);
        else if (layerOrder[target.layer] > layerOrder[owner.layer]) problems.push(`"${path}" (${owner.layer}) não pode referenciar "{${reference}}" (${target.layer})`);
        else if (reference === path) problems.push(`"${path}" referencia a si mesmo`);
      }
    }
  }
}

function mergeDefaults(base: SmzComponentDefaults, extra: SmzComponentDefaults | undefined): SmzComponentDefaults {
  const out: SmzComponentDefaults = { ...base };
  for (const [component, values] of Object.entries(extra ?? {})) out[component] = { ...(out[component] ?? {}), ...values };

  return out;
}

/** Tema sem nenhuma sobrescrita: o próprio catálogo, que é o preset padrão. */
export const SMZ_DEFAULT_THEME: SmzTheme = Object.freeze({
  name: 'default',
  overrides: Object.freeze({}),
  base: Object.freeze({ rootFontSize: 16, scale: 1 }),
  density: 'normal',
  defaults: Object.freeze({}),
});

/**
 * Declara o tema de um app. Valida os caminhos e as referências contra o catálogo e devolve o tema achatado.
 *
 * ```ts
 * export const appTheme = defineSmzTheme({
 *   semantic: { radius: { control: '0.25rem' }, dark: { color: { surface: { 0: '#17212f' } } } },
 * });
 * ```
 *
 * @throws se algum caminho ou referência não existir no catálogo.
 */
export function defineSmzTheme(definition: SmzThemeDefinition): SmzTheme {
  const parent = definition.extends ?? SMZ_DEFAULT_THEME;
  const own: Record<string, SmzTokenOverride> = {};
  const problems: string[] = [];
  collect(definition.primitive as Tree | undefined, 'primitive', own, problems);
  collect(definition.semantic as Tree | undefined, 'semantic', own, problems);
  collect(definition.components as Tree | undefined, 'component', own, problems);
  checkReferences(own, problems);
  if (problems.length > 0) throw new Error(`defineSmzTheme(${definition.name ?? 'tema'}): ${problems.join('; ')}`);

  const overrides: Record<string, SmzTokenOverride> = {};
  for (const [path, override] of Object.entries(parent.overrides)) overrides[path] = { ...override };
  for (const [path, override] of Object.entries(own)) overrides[path] = { ...(overrides[path] ?? {}), ...override };

  return Object.freeze({
    name: definition.name ?? parent.name,
    overrides: Object.freeze(overrides),
    base: Object.freeze({ ...parent.base, ...(definition.base ?? {}) }),
    density: definition.density ?? parent.density,
    defaults: Object.freeze(mergeDefaults(parent.defaults, definition.defaults)),
  });
}

/** Quantidade de tokens do catálogo, por camada (diagnóstico e documentação). */
export function smzCatalogSummary(): Record<SmzTokenLayer, number> {
  const summary: Record<SmzTokenLayer, number> = { primitive: 0, semantic: 0, component: 0 };
  for (const item of SMZ_TOKENS) summary[item.layer] += 1;

  return summary;
}
