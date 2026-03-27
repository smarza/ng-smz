import type { JsonRenderTreeSpec } from '@ngx-smz/ui-spec-render';
import { normalizeJsonRenderTreeInput } from '@ngx-smz/ui-spec-render';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Normalizes a **validated** canonical json-render document to the nested render tree used by
 * {@link SmzJsonNodeHostComponent} (**FR-001**).
 */
export function normalizeValidatedUiSpecificationToJsonRenderTree(specification: unknown): JsonRenderTreeSpec {
  if (!isPlainObject(specification)) {
    throw new Error('Specification must be a plain object.');
  }

  if (typeof specification['root'] !== 'string' || specification['root'] === '') {
    throw new Error('Specification root must be a non-empty string element id (canonical json-render protocol).');
  }

  return normalizeJsonRenderTreeInput(specification);
}
