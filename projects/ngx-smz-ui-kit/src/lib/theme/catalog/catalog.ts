import { SMZ_COMPONENT_TOKENS } from './components/index';
import { SMZ_PRIMITIVE_TOKENS } from './primitive';
import { SMZ_SEMANTIC_TOKENS } from './semantic';
import { SmzCatalogToken, SmzTokenDefinition, SmzTokenGroup, SmzTokenLayer, smzIsTokenDefinition } from './token.models';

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

/** `select.option.selected.background` -> `--smz-select-option-selected-background` (o segmento `default` some). */
export function smzTokenCssVar(path: string): string {
  const kebab = path
    .split('.')
    .filter((segment) => segment !== 'default')
    .map((segment) => segment.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase())
    .join('-');

  return `--smz-${kebab}`;
}

function flatten(group: SmzTokenGroup, layer: SmzTokenLayer, prefix: string, out: SmzCatalogToken[]): void {
  for (const [key, node] of Object.entries(group)) {
    const path = prefix === '' ? key : `${prefix}.${key}`;
    if (smzIsTokenDefinition(node)) {
      const definition: SmzTokenDefinition = node;
      out.push({ ...definition, path, layer, cssVar: definition.$cssVar ?? smzTokenCssVar(path) });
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
