import { SmzCatalogToken, SmzTokenLayer } from '@ngx-smz/ui-kit';

/** A token shown as a row: the catalog token and the text of the row (the path without the prefix of its group). */
export interface SmzTokenTreeLeaf {
  token: SmzCatalogToken;
  label: string;
}

/** A collapsible group of the token tree: a layer, or a path prefix inside a layer. */
export interface SmzTokenTreeNode {
  /** Stable id, used as the key of the open state: `L:semantic`, `N:semantic:color.primary`. */
  id: string;
  kind: 'layer' | 'group';
  layer: SmzTokenLayer;
  /** Path prefix shared by every token of the node. Empty for a layer. */
  prefix: string;
  label: string;
  /** Number of tokens under the node, at any depth. */
  count: number;
  /** Every token under the node, at any depth, in catalog order. */
  tokens: SmzCatalogToken[];
  groups: SmzTokenTreeNode[];
  leaves: SmzTokenTreeLeaf[];
}

export const SMZ_TOKEN_TREE_LAYERS: readonly SmzTokenLayer[] = ['primitive', 'semantic', 'component'];

/** Segments of a path that name a state: the row shows them as a tag. */
export const SMZ_TOKEN_TREE_STATES: readonly string[] = ['hover', 'active', 'focus', 'disabled', 'selected', 'invalid', 'sorted', 'checked', 'loading', 'current'];

/** Groups are created for the first two path segments; deeper segments stay in the label of the row. */
const MAX_GROUP_DEPTH = 2;

export function smzTokenTreeLayerId(layer: SmzTokenLayer): string {
  return `L:${layer}`;
}

export function smzTokenTreeGroupId(layer: SmzTokenLayer, prefix: string): string {
  return `N:${layer}:${prefix}`;
}

function branch(tokens: SmzCatalogToken[], layer: SmzTokenLayer, level: number): Pick<SmzTokenTreeNode, 'groups' | 'leaves'> {
  const leaves: SmzTokenTreeLeaf[] = [];
  const buckets = new Map<string, SmzCatalogToken[]>();
  for (const token of tokens) {
    const segments = token.path.split('.');
    if (segments.length - level <= 1 || level >= MAX_GROUP_DEPTH) {
      leaves.push({ token, label: segments.slice(level).join('.') || token.path });
    }
    else {
      const prefix = segments.slice(0, level + 1).join('.');
      const bucket = buckets.get(prefix);
      if (bucket == null) buckets.set(prefix, [token]);
      else bucket.push(token);
    }
  }
  const groups = Array.from(buckets, ([prefix, bucket]): SmzTokenTreeNode => ({
    id: smzTokenTreeGroupId(layer, prefix),
    kind: 'group',
    layer,
    prefix,
    label: prefix.split('.').slice(level).join('.'),
    count: bucket.length,
    tokens: bucket,
    ...branch(bucket, layer, level + 1),
  }));

  return { groups, leaves };
}

/**
 * Builds the three-layer tree from the flat catalog. Counts come from the tokens given, never from constants.
 * Components are sorted by name; the other layers keep the catalog order.
 */
export function smzBuildTokenTree(tokens: readonly SmzCatalogToken[]): SmzTokenTreeNode[] {
  return SMZ_TOKEN_TREE_LAYERS.map((layer): SmzTokenTreeNode => {
    const own = tokens.filter((token) => token.layer === layer);
    const content = branch(own, layer, 0);
    if (layer === 'component') content.groups.sort((a, b) => a.prefix.localeCompare(b.prefix));

    return { id: smzTokenTreeLayerId(layer), kind: 'layer', layer, prefix: '', label: layer, count: own.length, tokens: own, ...content };
  });
}

/** Ids of the nodes to open so the row of a token is rendered: its layer and the groups of its path. */
export function smzTokenTreeAncestors(token: Pick<SmzCatalogToken, 'path' | 'layer'>): string[] {
  const segments = token.path.split('.');
  const ids = [smzTokenTreeLayerId(token.layer)];
  for (let level = 0; level < MAX_GROUP_DEPTH && segments.length - level > 1; level += 1) {
    ids.push(smzTokenTreeGroupId(token.layer, segments.slice(0, level + 1).join('.')));
  }

  return ids;
}

/** `true` when the path belongs to the node: same layer and under its prefix. */
export function smzTokenTreeContains(node: Pick<SmzTokenTreeNode, 'layer' | 'prefix'>, token: Pick<SmzCatalogToken, 'path' | 'layer'>): boolean {
  if (token.layer !== node.layer) return false;

  return node.prefix === '' || token.path === node.prefix || token.path.startsWith(`${node.prefix}.`);
}

/** State named in a row label (`option.hover.background` -> `hover`), or `null`. */
export function smzTokenTreeState(label: string): string | null {
  return label.split('.').find((segment) => SMZ_TOKEN_TREE_STATES.includes(segment)) ?? null;
}
