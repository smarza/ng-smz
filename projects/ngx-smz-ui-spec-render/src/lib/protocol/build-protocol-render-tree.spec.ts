import { describe, expect, it } from 'vitest';

import { mapNestedProtocolNodeToRenderTreeNode } from './build-protocol-render-tree';

describe('mapNestedProtocolNodeToRenderTreeNode', () => {
  it('normalizes Modal to Dialog in the render tree', () => {
    const tree = mapNestedProtocolNodeToRenderTreeNode(
      {
        id: 'm1',
        type: 'Modal',
        props: { title: 'Example' },
        children: [],
      },
      {},
    );

    expect(tree.type).toBe('Dialog');
    expect(tree.props?.['title']).toBe('Example');
  });
});
