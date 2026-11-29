import '@angular/compiler';
import { SMZ_TOKENS, SmzCatalogToken, SmzTokenLayer, smzFindToken } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { SmzTokenTreeNode, smzBuildTokenTree, smzTokenTreeAncestors, smzTokenTreeContains, smzTokenTreeGroupId, smzTokenTreeLayerId, smzTokenTreeState } from './token-tree';

const fake = (path: string, layer: SmzTokenLayer): SmzCatalogToken => ({ path, layer, cssVar: `--${path}`, $type: 'color', $value: 'red', $description: path });

/** Paths of the rows reachable from a node, depth first. */
function rows(node: SmzTokenTreeNode): string[] {
  return [...node.leaves.map((leaf) => leaf.token.path), ...node.groups.flatMap(rows)];
}

function find(nodes: SmzTokenTreeNode[], id: string): SmzTokenTreeNode | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    const inside = find(node.groups, id);
    if (inside != null) return inside;
  }

  return undefined;
}

describe('smzBuildTokenTree', () => {
  it('has the three layers with the counts of the catalog', () => {
    const tree = smzBuildTokenTree(SMZ_TOKENS);

    expect(tree.map((node) => node.layer)).toEqual(['primitive', 'semantic', 'component']);
    for (const node of tree) expect(node.count).toBe(SMZ_TOKENS.filter((token) => token.layer === node.layer).length);
    expect(tree.reduce((total, node) => total + node.count, 0)).toBe(SMZ_TOKENS.length);
  });

  it('reaches every token exactly once', () => {
    const paths = smzBuildTokenTree(SMZ_TOKENS).flatMap(rows);

    expect(paths.length).toBe(SMZ_TOKENS.length);
    expect(new Set(paths).size).toBe(SMZ_TOKENS.length);
  });

  it('groups by the first two path segments and keeps the rest in the row label', () => {
    const tree = smzBuildTokenTree([
      fake('white', 'primitive'),
      fake('button.radius', 'component'),
      fake('button.solid.primary.hover.background', 'component'),
      fake('button.solid.primary.background', 'component'),
      fake('accordion.gap', 'component'),
    ]);
    const [primitive, semantic, component] = tree;

    expect(primitive.leaves.map((leaf) => leaf.label)).toEqual(['white']);
    expect(semantic.count).toBe(0);
    expect(component.groups.map((group) => group.label)).toEqual(['accordion', 'button']);
    const button = component.groups[1];
    expect(button.count).toBe(3);
    expect(button.leaves.map((leaf) => leaf.label)).toEqual(['radius']);
    expect(button.groups.map((group) => [group.label, group.prefix, group.count])).toEqual([['solid', 'button.solid', 2]]);
    expect(button.groups[0].groups).toEqual([]);
    expect(button.groups[0].leaves.map((leaf) => leaf.label)).toEqual(['primary.hover.background', 'primary.background']);
  });

  it('gives unique ids to the nodes', () => {
    const ids: string[] = [];
    const collect = (node: SmzTokenTreeNode): void => {
      ids.push(node.id);
      node.groups.forEach(collect);
    };
    smzBuildTokenTree(SMZ_TOKENS).forEach(collect);

    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('smzTokenTreeAncestors', () => {
  it('lists the layer and the groups of the path', () => {
    expect(smzTokenTreeAncestors({ path: 'color.primary.default', layer: 'semantic' })).toEqual([
      smzTokenTreeLayerId('semantic'),
      smzTokenTreeGroupId('semantic', 'color'),
      smzTokenTreeGroupId('semantic', 'color.primary'),
    ]);
    expect(smzTokenTreeAncestors({ path: 'button.radius', layer: 'component' })).toEqual([smzTokenTreeLayerId('component'), smzTokenTreeGroupId('component', 'button')]);
    expect(smzTokenTreeAncestors({ path: 'white', layer: 'primitive' })).toEqual([smzTokenTreeLayerId('primitive')]);
  });

  it('opens nodes that exist and hold the row, for every token of the catalog', () => {
    const tree = smzBuildTokenTree(SMZ_TOKENS);
    for (const token of SMZ_TOKENS) {
      const ancestors = smzTokenTreeAncestors(token);
      const last = find(tree, ancestors[ancestors.length - 1]);
      expect(last?.leaves.some((leaf) => leaf.token.path === token.path), token.path).toBe(true);
    }
  });
});

describe('smzTokenTreeContains', () => {
  it('matches by layer and by whole path segments', () => {
    const token = smzFindToken('color.primary.default') as SmzCatalogToken;

    expect(smzTokenTreeContains({ layer: 'semantic', prefix: '' }, token)).toBe(true);
    expect(smzTokenTreeContains({ layer: 'semantic', prefix: 'color.primary' }, token)).toBe(true);
    expect(smzTokenTreeContains({ layer: 'semantic', prefix: 'color.pri' }, token)).toBe(false);
    expect(smzTokenTreeContains({ layer: 'component', prefix: '' }, token)).toBe(false);
  });
});

describe('smzTokenTreeState', () => {
  it('finds the state segment of a label', () => {
    expect(smzTokenTreeState('option.hover.background')).toBe('hover');
    expect(smzTokenTreeState('primary.background')).toBeNull();
  });
});
