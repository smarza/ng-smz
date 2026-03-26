import type { SmzJsonRenderSpec } from '@ngx-smz/ui-spec-render';
import { normalizeSmzJsonRenderSpecInput } from '@ngx-smz/ui-spec-render';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Converts a **validated** and **catalog-supported** canonical json-render document into the nested render-engine
 * tree consumed by {@link SmzJsonNodeHostComponent} (**FR-003**).
 */
export function convertValidatedUiSpecificationToSmzJsonRenderSpec(specification: unknown): SmzJsonRenderSpec {
  if (!isPlainObject(specification)) {
    throw new Error('Specification must be a plain object.');
  }

  if (typeof specification['root'] !== 'string' || specification['root'] === '') {
    throw new Error('Specification root must be a non-empty string element id (canonical json-render protocol).');
  }

  return normalizeSmzJsonRenderSpecInput(specification);
}
