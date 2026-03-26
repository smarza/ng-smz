import { isSmzNodeType } from '@ngx-smz/ui-spec-render';

/**
 * json-render protocol catalog kinds mapped by {@link mapNestedToSmzRoot} (nested protocol documents).
 */
const SUPPORTED_PROTOCOL_ELEMENT_KINDS: ReadonlySet<string> = new Set([
  'Button',
  'Card',
  'CenteredContainer',
  'Checkbox',
  'Form',
  'Heading',
  'Input',
  'Link',
  'Page',
  'Row',
  'Stack',
  'Tag',
  'Text',
]);

/**
 * Returns whether a `type` string is supported for SMZ catalog rendering at this release (**FR-006**, **FR-014**).
 */
export function isSupportedUiRenderKind(elementType: string): boolean {
  if (isSmzNodeType(elementType)) {
    return true;
  }

  return SUPPORTED_PROTOCOL_ELEMENT_KINDS.has(elementType);
}
