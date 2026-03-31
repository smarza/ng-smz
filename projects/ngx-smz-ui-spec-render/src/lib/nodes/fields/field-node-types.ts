/**
 * Field nodes are rendered by the form subtree (`Form` + `smz-form-group`); the json node host does not
 * paint them directly in the layout switch.
 */
const DECLARATIVE_FIELD_PROTOCOL_NODE_TYPES: ReadonlySet<string> = new Set([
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
]);

export function isDeclarativeFieldNodeType(type: string): boolean {
  return DECLARATIVE_FIELD_PROTOCOL_NODE_TYPES.has(type);
}
