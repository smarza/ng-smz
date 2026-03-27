import { isJsonRenderProtocolElementKind } from '@ngx-smz/ui-spec-render';

/**
 * Legacy flat documents may still list `smz.*` element types; `normalizeJsonRenderTreeInput` maps them to
 * protocol kinds. Host catalog checks must allow these through until all consumers migrate off legacy wire
 * types.
 */
const LEGACY_SMZ_FLAT_ELEMENT_TYPES: ReadonlySet<string> = new Set([
  'smz.page',
  'smz.centered-container',
  'smz.stack',
  'smz.row',
  'smz.card',
  'smz.heading',
  'smz.text',
  'smz.tag',
  'smz.form',
  'smz.field.email',
  'smz.field.password',
  'smz.field.checkbox',
  'smz.button',
  'smz.link',
]);

/**
 * Returns whether a `type` string is supported for UI render at this release (**FR-006**, **FR-014**).
 */
export function isSupportedUiRenderKind(elementType: string): boolean {
  if (isJsonRenderProtocolElementKind(elementType)) {
    return true;
  }

  return LEGACY_SMZ_FLAT_ELEMENT_TYPES.has(elementType);
}
