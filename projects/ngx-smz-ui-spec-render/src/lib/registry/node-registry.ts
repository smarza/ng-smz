import type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

/**
 * Broad category used internally for tests and future extension points.
 */
export type SmzNodeRenderCategory = 'layout' | 'form' | 'field' | 'action' | 'content';

const registry: Readonly<Partial<Record<JsonRenderProtocolElementKind, SmzNodeRenderCategory>>> = {
  Page: 'layout',
  CenteredContainer: 'layout',
  Stack: 'layout',
  Row: 'layout',
  Card: 'layout',
  Dialog: 'layout',
  Heading: 'content',
  Text: 'content',
  Tag: 'content',
  Form: 'form',
  Input: 'field',
  TextArea: 'field',
  MaskInput: 'field',
  ContentMask: 'field',
  Checkbox: 'field',
  CheckboxGroup: 'field',
  Switch: 'field',
  RadioGroup: 'field',
  InputNumber: 'field',
  CurrencyInput: 'field',
  DatePicker: 'field',
  ColorPicker: 'field',
  Select: 'field',
  MultiSelect: 'field',
  LinkedSelect: 'field',
  LinkedMultiSelect: 'field',
  FileUpload: 'field',
  EditableList: 'field',
  TagArea: 'field',
  AutocompleteTagArea: 'field',
  TreeSelect: 'field',
  TextButton: 'field',
  Button: 'action',
  Link: 'action',
};

/**
 * Returns the coarse render category for a protocol element kind, or **undefined** when the kind is not
 * registered for this renderer (runtime guard for **FR-015**).
 */
export function getRendererCatalogCategoryForKind(kind: string): SmzNodeRenderCategory | undefined {
  return registry[kind as JsonRenderProtocolElementKind];
}

/**
 * Maps each catalog type to a coarse render category (registry pattern for FR-003).
 */
export class SmzNodeRegistry {
  public getCategory(type: string): SmzNodeRenderCategory | undefined {
    return getRendererCatalogCategoryForKind(type);
  }
}

export const smzNodeRegistry = new SmzNodeRegistry();
