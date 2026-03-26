import type { JsonRenderNestedElementNode } from '@ngx-smz/ui-spec';
import type { SmzJsonRenderSpec } from '@ngx-smz/ui-spec-render';
import { normalizeSmzJsonRenderSpecInput } from '@ngx-smz/ui-spec-render';

import { detectUiSpecificationDocumentShape } from './ui-specification-document-shape';
import { mapNestedSpecificationNodeToSmzNode } from './map-nested-specification-to-smz-tree';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Converts a **validated** and **catalog-supported** UI specification into the render-engine tree consumed by
 * {@link SmzJsonNodeHostComponent}.
 *
 * **FR-025 / FR-026**: The **only** required interchange with consumers is the **generic** json-render protocol
 * document modeled by **`@ngx-smz/ui-spec`**. {@link SmzJsonRenderSpec} is an **internal** normalized shape for
 * **`@ngx-smz/ui-spec-render`** (catalog + layout + forms)—not a second public specification format hosts must
 * author, store, or translate into as a mandatory step.
 */
export function convertValidatedUiSpecificationToSmzJsonRenderSpec(specification: unknown): SmzJsonRenderSpec {
  if (!isPlainObject(specification)) {
    throw new Error('Specification must be a plain object.');
  }

  const shape = detectUiSpecificationDocumentShape(specification);

  if (shape === 'flat') {
    return normalizeSmzJsonRenderSpecInput(specification);
  }

  const root = specification['root'];
  const state = specification['state'];

  if (shape === 'native_nested') {
    return specification as unknown as SmzJsonRenderSpec;
  }

  if (!isPlainObject(root)) {
    throw new Error('Specification root must be an object for nested protocol conversion.');
  }

  return {
    version: typeof specification['version'] === 'string' ? specification['version'] : '0.0.0',
    root: mapNestedSpecificationNodeToSmzNode(root as unknown as JsonRenderNestedElementNode, state),
  };
}
