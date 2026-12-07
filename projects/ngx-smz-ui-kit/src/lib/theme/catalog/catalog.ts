import { SMZ_TOKEN_GALLERY_ENTRIES } from './components/gallery-entries';
import { SMZ_COMPONENT_TOKENS } from './components/index';
import { SMZ_PRIMITIVE_TOKENS } from './primitive';
import { SMZ_SEMANTIC_TOKENS } from './semantic';
import { SmzCatalogToken, SmzTailwindThemeKey, SmzTokenDefinition, SmzTokenGroup, SmzTokenLayer, SmzTokenUtility, smzIsTokenDefinition } from './token.models';

/** Catálogo de tokens do Design System SMZ: fonte única do tema, do preset Tailwind, da documentação e do editor. */
export const SMZ_TOKEN_CATALOG = {
  primitive: SMZ_PRIMITIVE_TOKENS,
  semantic: SMZ_SEMANTIC_TOKENS,
  components: SMZ_COMPONENT_TOKENS,
};

const LAYERS: [keyof typeof SMZ_TOKEN_CATALOG, SmzTokenLayer][] = [
  ['primitive', 'primitive'],
  ['semantic', 'semantic'],
  ['components', 'component'],
];

const kebab = (segment: string): string => segment.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** `select.option.selected.background` -> `--smz-select-option-selected-background` (o segmento `default` some). */
export function smzTokenCssVar(path: string): string {
  const name = path
    .split('.')
    .filter((segment) => segment !== 'default')
    .map(kebab)
    .join('-');

  return `--smz-${name}`;
}

/**
 * Propriedade de um token de componente (último segmento do caminho) -> chave do tema do Tailwind e sufixo do nome.
 * `button.solid.primary.hover.background` vira `backgroundColor['ui-button-solid-primary-hover']`, usado como
 * `hover:bg-ui-button-solid-primary-hover`. Sufixo só onde dois tokens da mesma parte cairiam no mesmo utilitário.
 */
export const SMZ_COMPONENT_PROPERTIES: Record<string, { keys: SmzTailwindThemeKey[]; suffix?: string }> = {
  background: { keys: ['backgroundColor'] },
  color: { keys: ['textColor'] },
  borderColor: { keys: ['borderColor'] },
  ringColor: { keys: ['ringColor'] },
  outlineColor: { keys: ['outlineColor'] },
  fill: { keys: ['fill'] },
  stroke: { keys: ['stroke'] },
  radius: { keys: ['borderRadius'] },
  shadow: { keys: ['boxShadow'] },
  padding: { keys: ['padding'] },
  paddingX: { keys: ['padding'], suffix: '-x' },
  paddingY: { keys: ['padding'], suffix: '-y' },
  margin: { keys: ['margin'] },
  offset: { keys: ['inset', 'margin'], suffix: '-offset' },
  gap: { keys: ['gap'] },
  height: { keys: ['height', 'minHeight'] },
  width: { keys: ['width', 'minWidth'] },
  minWidth: { keys: ['minWidth'], suffix: '-min' },
  minHeight: { keys: ['minHeight'], suffix: '-min' },
  maxWidth: { keys: ['maxWidth'], suffix: '-max' },
  maxHeight: { keys: ['maxHeight'], suffix: '-max' },
  size: { keys: ['size', 'width', 'height'], suffix: '-size' },
  fontSize: { keys: ['fontSize'], suffix: '-size' },
  fontWeight: { keys: ['fontWeight'] },
  fontFamily: { keys: ['fontFamily'], suffix: '-family' },
  lineHeight: { keys: ['lineHeight'] },
  borderWidth: { keys: ['borderWidth'], suffix: '-width' },
  ringWidth: { keys: ['ringWidth'], suffix: '-width' },
  opacity: { keys: ['opacity'] },
  duration: { keys: ['transitionDuration'] },
  zIndex: { keys: ['zIndex'] },
};

/** Utilitários Tailwind de um token de componente, derivados do caminho. */
function componentUtilities(path: string): SmzTokenUtility[] {
  const segments = path.split('.');
  const property = SMZ_COMPONENT_PROPERTIES[segments[segments.length - 1]];
  if (property == null) throw new Error(`Design tokens: "${path}" termina em uma propriedade desconhecida (veja SMZ_COMPONENT_PROPERTIES).`);
  const name = `ui-${segments.slice(0, -1).filter((segment) => segment !== 'default').map(kebab).join('-')}${property.suffix ?? ''}`;

  return property.keys.map((key) => ({ key, name }));
}

function flatten(group: SmzTokenGroup, layer: SmzTokenLayer, prefix: string, out: SmzCatalogToken[]): void {
  for (const [key, node] of Object.entries(group)) {
    const path = prefix === '' ? key : `${prefix}.${key}`;
    if (smzIsTokenDefinition(node)) {
      const definition: SmzTokenDefinition = node;
      const utilities = definition.$utilities ?? (layer === 'component' ? componentUtilities(path) : undefined);
      const components = definition.$components ?? (layer === 'component' ? [path.split('.')[0].replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()] : undefined);
      out.push({ ...definition, ...(utilities ? { $utilities: utilities } : {}), ...(components ? { $components: components } : {}), path, layer, cssVar: definition.$cssVar ?? smzTokenCssVar(path) });
    }
    else {
      flatten(node, layer, path, out);
    }
  }
}

function build(): SmzCatalogToken[] {
  const out: SmzCatalogToken[] = [];
  for (const [key, layer] of LAYERS) flatten(SMZ_TOKEN_CATALOG[key] as SmzTokenGroup, layer, '', out);

  return out;
}

/** Todos os tokens, achatados, na ordem primitivo, semântico, componente. */
export const SMZ_TOKENS: SmzCatalogToken[] = build();

const BY_PATH = new Map<string, SmzCatalogToken>(SMZ_TOKENS.map((item) => [item.path, item]));

export function smzFindToken(path: string): SmzCatalogToken | undefined {
  return BY_PATH.get(path);
}

/** Ids das entradas da galeria de referência que mostram um grupo de tokens de componente (`table` -> `smz-tables`, `easy-table`). */
export function smzTokenGalleryEntries(component: string): string[] {
  return SMZ_TOKEN_GALLERY_ENTRIES[component] ?? [component];
}

export { SMZ_TOKEN_GALLERY_ENTRIES };

const REFERENCE = /\{([^{}]+)\}/g;

/**
 * Expressão CSS que lê um token semântico ou de componente.
 *
 * Token de componente não é declarado no preset padrão: o utilitário lê a variável com o padrão do catálogo como
 * fallback (`var(--smz-button-radius, var(--smz-radius-control))`). Assim o tema só emite o que o app sobrescreve,
 * e trocar um semântico em um escopo continua valendo para os componentes dentro dele.
 */
export function smzTokenVarExpression(item: SmzCatalogToken, depth: number = 0): string {
  if (item.layer !== 'component') return `var(${item.cssVar})`;
  if (typeof item.$value !== 'string') throw new Error(`Design tokens: "${item.path}" é de componente e não pode ter valor por modo; aponte para um semântico.`);
  if (depth > 16) throw new Error(`Design tokens: referência circular em "${item.path}".`);
  const fallback = item.$value.replace(REFERENCE, (_, reference: string) => {
    const target = BY_PATH.get(reference);
    if (target == null || target.layer === 'primitive') throw new Error(`Design tokens: "${item.path}" precisa referenciar token semântico ou de componente, não "{${reference}}".`);

    return smzTokenVarExpression(target, depth + 1);
  });

  return item.$appDefinedOnly === true ? `var(${item.cssVar}, var(${smzTokenDefaultVar(item)}, ${fallback}))` : `var(${item.cssVar}, ${fallback})`;
}

/** Variável com o padrão convertido de um token `$appDefinedOnly` (`--smz-x-default`). */
export function smzTokenDefaultVar(item: SmzCatalogToken): string {
  return `${item.cssVar}-default`;
}
