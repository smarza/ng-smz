import { describe, expect, it } from 'vitest';

import { getRendererCatalogCategoryForKind } from './node-registry';

describe('getRendererCatalogCategoryForKind (FR-015 guard)', () => {
  it('returns undefined for kinds not registered in the renderer catalog', () => {
    expect(getRendererCatalogCategoryForKind('NotARealProtocolKind')).toBeUndefined();
  });

  it('returns a category for protocol element kinds implemented by this release', () => {
    expect(getRendererCatalogCategoryForKind('Form')).toBe('form');
    expect(getRendererCatalogCategoryForKind('Input')).toBe('field');
    expect(getRendererCatalogCategoryForKind('Dialog')).toBe('layout');
  });
});
