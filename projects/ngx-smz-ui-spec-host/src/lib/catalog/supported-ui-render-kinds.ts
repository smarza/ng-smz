import { isJsonRenderProtocolElementKind } from '@ngx-smz/ui-spec-render';

/**
 * Returns whether a `type` string is supported for UI render at this release (**FR-006**, **FR-014**).
 * Only json-render **protocol** element kinds are supported; legacy `smz.*` wire types are not accepted.
 */
export function isSupportedUiRenderKind(elementType: string): boolean {
  return isJsonRenderProtocolElementKind(elementType);
}
