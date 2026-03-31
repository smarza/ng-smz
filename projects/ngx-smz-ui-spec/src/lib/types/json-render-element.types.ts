import type { JsonRenderCatalogActionName } from '../catalog/json-render-catalog-action-names';
import type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

import type { JsonRenderRepeatConfig } from './json-render-repeat.types';

/**
 * Single wire shape for **`props.action`** on interactive controls (**FR-003**): catalog **name** + optional **params**.
 * No legacy parallel shape (`type: 'submit' | 'navigate'`, etc.).
 */
export interface JsonRenderCatalogNamedActionWire {
  readonly name: JsonRenderCatalogActionName;
  readonly params?: Readonly<Record<string, unknown>>;
}

/**
 * One entry in the canonical json-render **`elements`** map (`elements[elementId]`).
 * **`children`** holds **child element ids** (references into the same map), not nested node objects.
 */
export interface JsonRenderElementNode {
  readonly type: JsonRenderProtocolElementKind;
  readonly props?: Readonly<Record<string, unknown>> & {
    readonly action?: JsonRenderCatalogNamedActionWire;
  };
  readonly children?: readonly string[];
  /**
   * Optional visibility expression (json-render / host DSL). Kept as `unknown` until the protocol exposes a
   * discriminated union; see `specs/234-scoped-type-safety/contracts/static-typing-scope.md` and spec edge cases.
   */
  readonly visible?: unknown;
  readonly repeat?: JsonRenderRepeatConfig;
  readonly watch?: Readonly<Record<string, unknown>>;
  readonly on?: Readonly<Record<string, unknown>>;
}
