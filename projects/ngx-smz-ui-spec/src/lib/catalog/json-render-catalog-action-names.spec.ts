import { describe, expect, it } from 'vitest';

import {
  isJsonRenderHostOtherCatalogActionName,
  JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES,
} from './json-render-catalog-action-names';

function identityString(value: string): string {
  return value;
}

describe('json-render-catalog-action-names', () => {
  it('JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES lists generic host-forwarded actions', () => {
    expect(JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES).toEqual([
      'apiCall',
      'dispatch',
      'export_data',
      'setState',
    ]);
  });

  it('isJsonRenderHostOtherCatalogActionName narrows at the boundary', () => {
    expect(isJsonRenderHostOtherCatalogActionName('dispatch')).toBe(true);
    expect(isJsonRenderHostOtherCatalogActionName('navigate')).toBe(false);
    expect(isJsonRenderHostOtherCatalogActionName('not_registered')).toBe(false);

    const candidate = identityString('setState');

    if (isJsonRenderHostOtherCatalogActionName(candidate)) {
      const narrowed: (typeof JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES)[number] = candidate;

      expect(narrowed).toBe('setState');
    }
  });
});
