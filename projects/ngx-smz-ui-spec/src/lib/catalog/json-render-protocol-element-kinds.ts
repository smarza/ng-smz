/**
 * Single source of truth for json-render **protocol** element `type` strings used by validation and authoring
 * (**FR-004**, **FR-007**). Semantics align with `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`.
 *
 * `@ngx-smz/ui-spec-render` re-exports these symbols for the render pipeline; it does not own the canonical list.
 *
 * Roadmap de cobertura (kinds vs `@ngx-smz/core`, PrimeNG, layouts): see
 * `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md`.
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
  'TextArea',
  'MaskInput',
  'ContentMask',
  'Checkbox',
  'CheckboxGroup',
  'Switch',
  'RadioGroup',
  'InputNumber',
  'CurrencyInput',
  'DatePicker',
  'ColorPicker',
  'Select',
  'MultiSelect',
  'LinkedSelect',
  'LinkedMultiSelect',
  'FileUpload',
  'EditableList',
  'TagArea',
  'AutocompleteTagArea',
  'TreeSelect',
  'TextButton',
  'Button',
  'Link',
  'Dialog',
  'Modal',
] as const;

export type JsonRenderProtocolElementKind = (typeof JSON_RENDER_PROTOCOL_ELEMENT_KINDS)[number];

export function isJsonRenderProtocolElementKind(value: string): value is JsonRenderProtocolElementKind {
  return (JSON_RENDER_PROTOCOL_ELEMENT_KINDS as readonly string[]).includes(value);
}
