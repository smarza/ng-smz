/**
 * Declarative screen document for @ngx-smz/ui-spec-render (MVP catalog).
 */

export type SmzNodeType =
  | 'smz.page'
  | 'smz.centered-container'
  | 'smz.stack'
  | 'smz.row'
  | 'smz.card'
  | 'smz.heading'
  | 'smz.text'
  | 'smz.tag'
  | 'smz.form'
  | 'smz.field.email'
  | 'smz.field.password'
  | 'smz.field.checkbox'
  | 'smz.button'
  | 'smz.link';

export const SMZ_KNOWN_NODE_TYPES: readonly SmzNodeType[] = [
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
] as const;

export function isSmzNodeType(value: string): value is SmzNodeType {
  return (SMZ_KNOWN_NODE_TYPES as readonly string[]).includes(value);
}

export interface SmzNode {
  id: string;
  type: SmzNodeType;
  props?: Record<string, unknown>;
  children?: SmzNode[];
}

export interface SmzJsonRenderSpec {
  version: string;
  root: SmzNode;
}

export interface SmzSubmitActionDefinition {
  type: 'submit';
  formId: string;
}

export interface SmzNavigateActionDefinition {
  type: 'navigate';
  to: string;
}

export type SmzActionDefinition = SmzSubmitActionDefinition | SmzNavigateActionDefinition;

/**
 * Declarative validators attached to field props (see data-model.md §4).
 */
export interface SmzValidatorsConfig {
  required?: boolean;
  email?: boolean;
  minLength?: number;
  maxLength?: number;
}
