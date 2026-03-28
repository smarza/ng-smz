import { describe, expect, it } from 'vitest';

import { normalizeValidatedUiSpecificationToJsonRenderTree } from './normalize-validated-ui-specification-to-json-render-tree';

describe('normalizeValidatedUiSpecificationToJsonRenderTree (FR-025, FR-026)', () => {
  it('preserves generic protocol vocabulary in the nested render tree (no smz.* interchange)', () => {
    const protocolFlat: unknown = {
      version: '1.0.0',
      root: 'page-root',
      elements: {
        'page-root': { type: 'Page', children: [] },
      },
    };

    const result = normalizeValidatedUiSpecificationToJsonRenderTree(protocolFlat);

    expect(typeof result.root).toBe('object');
    expect(result.root).not.toBeNull();

    if (typeof result.root === 'object' && result.root !== null && 'type' in result.root) {
      expect(String((result.root as { type: unknown }).type)).toBe('Page');
    }
  });

  it('normalizes legacy flat smz catalog elements to protocol element kinds in the nested tree', () => {
    const nativeFlat: unknown = {
      version: '0.1.0',
      root: 'login-card',
      elements: {
        'login-card': { type: 'smz.card', children: [] },
      },
    };

    const result = normalizeValidatedUiSpecificationToJsonRenderTree(nativeFlat);

    expect(result.root.type).toBe('Card');
  });
});
