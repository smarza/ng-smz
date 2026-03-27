/**
 * Single source of truth for json-render **protocol** element `type` strings used by validation,
 * structural normalization, and renderer dispatch (**FR-004**, **FR-007**).
 *
 * These names align with `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`.
 */
export const JSON_RENDER_PROTOCOL_ELEMENT_KINDS = [
  'Page',
  'CenteredContainer',
  'Stack',
  'Row',
  'Card',
  'Heading',
  'Text',
  'Tag',
  'Form',
  'Input',
  'Checkbox',
  'Button',
  'Link',
] as const;

export type JsonRenderProtocolElementKind = (typeof JSON_RENDER_PROTOCOL_ELEMENT_KINDS)[number];

export function isJsonRenderProtocolElementKind(value: string): value is JsonRenderProtocolElementKind {
  return (JSON_RENDER_PROTOCOL_ELEMENT_KINDS as readonly string[]).includes(value);
}
