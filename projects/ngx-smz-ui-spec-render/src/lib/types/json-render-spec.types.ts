/**
 * **Internal render-engine** types for `@ngx-smz/ui-spec-render` — **not** the public JSON interchange.
 *
 * - **Authoring / interchange** (single generic protocol): flat `elements` + string `root`, protocol `type`
 *   strings per `json-render-documentation.md` — see **`JsonRenderSpecificationDocument`** in **`@ngx-smz/ui-spec`**.
 * - **This file**: after **`normalizeSmzJsonRenderSpecInput`** (and protocol→SMZ mapping where applicable), the
 *   document becomes a **nested tree**: **`SmzJsonRenderSpec.root`** is a **`SmzNode`** whose **`children`** are
 *   nested **`SmzNode[]`**. That shape matches how **`SmzJsonNodeHostComponent`** recurses at runtime. It is
 *   intentionally **not** a flat `elements` map — that map exists only on the wire / in **`@ngx-smz/ui-spec`**.
 *
 * **`smz.*` `type` strings**: the SMZ **catalog** kinds this package renders (forms, layout, fields). Generic
 * protocol kinds (e.g. `Page`, `Card`) are **mapped** to these nodes before render; they are not duplicated here
 * as a second interchange — they are internal implementation types for the renderer.
 */

/**
 * SMZ catalog node kinds implemented by this renderer (after mapping from the generic protocol where needed).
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

/**
 * One node in the **internal** nested tree consumed by the SMZ json-render host. **`children`** are nested
 * nodes, not element ids — contrast with **`JsonRenderElementNode.children`** in **`@ngx-smz/ui-spec`** (id references).
 */
export interface SmzNode {
  id: string;
  type: SmzNodeType;
  props?: Record<string, unknown>;
  children?: SmzNode[];
}

/**
 * Normalized **internal** screen document: version + **nested** `root` for the render pipeline.
 * For the flat interchange shape, use **`JsonRenderSpecificationDocument`** from **`@ngx-smz/ui-spec`**.
 */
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
 * Declarative validators attached to field props in **`SmzNode.props`**.
 */
export interface SmzValidatorsConfig {
  required?: boolean;
  email?: boolean;
  minLength?: number;
  maxLength?: number;
}
