import { describe, expect, it } from 'vitest';

import { JSON_RENDER_CATALOG_ACTION_NAMES } from '@ngx-smz/ui-spec';

import { createDefaultDeclarativeCatalogActionRegistry } from './default-declarative-catalog-action-registry';

describe('createDefaultDeclarativeCatalogActionRegistry', () => {
  it('registry keys cover all JSON_RENDER_CATALOG_ACTION_NAMES', () => {
    const registry = createDefaultDeclarativeCatalogActionRegistry();

    for (const actionName of JSON_RENDER_CATALOG_ACTION_NAMES) {
      expect(registry[actionName]).toBeDefined();
      expect(typeof registry[actionName]).toBe('function');
    }
  });
});
