import { describe, expect, it } from 'vitest';

import { convertValidatedUiSpecificationToSmzJsonRenderSpec } from './convert-validated-ui-specification-to-smz-spec';

describe('convertValidatedUiSpecificationToSmzJsonRenderSpec (FR-025, FR-026)', () => {
  it('maps generic protocol vocabulary to internal smz nodes without requiring a separate SMZ-only interchange file', () => {
    const protocolNested: unknown = {
      version: '1.0.0',
      root: {
        id: 'page-root',
        type: 'Page',
        children: [],
      },
    };

    const result = convertValidatedUiSpecificationToSmzJsonRenderSpec(protocolNested);

    expect(typeof result.root).toBe('object');
    expect(result.root).not.toBeNull();

    if (typeof result.root === 'object' && result.root !== null && 'type' in result.root) {
      expect(String((result.root as { type: unknown }).type)).toMatch(/^smz\./);
    }
  });

  it('passes through an all-smz nested tree as the internal render model', () => {
    const nativeNested: unknown = {
      version: '0.1.0',
      root: {
        id: 'login-card',
        type: 'smz.card',
        children: [],
      },
    };

    const result = convertValidatedUiSpecificationToSmzJsonRenderSpec(nativeNested);

    expect(result).toBe(nativeNested);
  });
});
