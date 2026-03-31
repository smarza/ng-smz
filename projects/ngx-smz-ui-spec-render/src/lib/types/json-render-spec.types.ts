/**
 * **Internal render-engine** types for `@ngx-smz/ui-spec-render` — nested tree after normalization.
 *
 * - **Authoring / interchange**: flat `elements` + string `root`, protocol `type` strings per
 *   `json-render-documentation.md` — see **`JsonRenderSpecificationDocument`** in **`@ngx-smz/ui-spec`**.
 * - **This file**: after **`normalizeJsonRenderTreeInput`**, the document has a **nested** `root` whose
 *   **`children`** are nested **`JsonRenderTreeNode[]`**. Element **`type`** values remain **protocol**
 *   catalog strings (e.g. `Form`, `Page`).
 */

import type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

export type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

export type {
  JsonRenderCatalogActionName,
  JsonRenderCatalogNamedActionWire,
  JsonRenderHostOtherCatalogActionName,
} from '@ngx-smz/ui-spec';

export {
  JSON_RENDER_CATALOG_ACTION_NAMES,
  JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES,
  isJsonRenderCatalogActionName,
  isJsonRenderHostOtherCatalogActionName,
} from '@ngx-smz/ui-spec';

export type JsonRenderTreeNodeType = JsonRenderProtocolElementKind;

/**
 * One node in the nested tree consumed by the json-render node host. **`children`** are nested nodes,
 * not element ids — contrast with **`JsonRenderElementNode.children`** in **`@ngx-smz/ui-spec`** (id references).
 */
export interface JsonRenderTreeNode {
  id: string;
  type: JsonRenderTreeNodeType;
  props?: Record<string, unknown>;
  children?: JsonRenderTreeNode[];
  /**
   * Protocol interaction hooks (e.g. `on.press` with `validateForm`) preserved from the flat document.
   */
  on?: Readonly<Record<string, unknown>>;
}

/**
 * Normalized screen document: version + **nested** `root` for the render pipeline.
 * For the flat interchange shape, use **`JsonRenderSpecificationDocument`** from **`@ngx-smz/ui-spec`**.
 */
export interface JsonRenderTreeSpec {
  version: string;
  root: JsonRenderTreeNode;
}

/**
 * Declarative validators attached to field props in **`JsonRenderTreeNode.props`**.
 */
export interface SmzValidatorsConfig {
  required?: boolean;
  email?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
}
