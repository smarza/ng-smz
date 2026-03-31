/*
 * Public API surface of @ngx-smz/ui-spec
 *
 * Element `type` strings are **json-render protocol** kinds defined in this package.
 * See `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` for semantics.
 */

/** Canonical json-render document: string `root`, flat `elements` map, optional `state`. */
export type { JsonRenderSpecificationDocument } from './lib/types/json-render-document.types';

/** One entry in the `elements` map; `children` are child element ids. */
export type { JsonRenderCatalogNamedActionWire, JsonRenderElementNode } from './lib/types/json-render-element.types';

/**
 * Canonical protocol element kind names (e.g. `Page`, `Form`, `Input`).
 * Source of truth: **this package** (`json-render-protocol-element-kinds.ts`).
 */
export type { JsonRenderProtocolElementKind } from './lib/catalog/json-render-protocol-element-kinds';

/** Readonly array of all protocol element kind string literals. */
export { JSON_RENDER_PROTOCOL_ELEMENT_KINDS, isJsonRenderProtocolElementKind } from './lib/catalog/json-render-protocol-element-kinds';

/** Canonical catalog action `name` literals (e.g. `dispatch`, `navigate`, `submit_form`). */
export type { JsonRenderCatalogActionName } from './lib/catalog/json-render-catalog-action-names';

/** Readonly array of all supported catalog action name string literals. */
export {
  JSON_RENDER_CATALOG_ACTION_NAMES,
  JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES,
  isJsonRenderCatalogActionName,
  isJsonRenderHostOtherCatalogActionName,
} from './lib/catalog/json-render-catalog-action-names';

/** Action names forwarded as host “other” catalog events (after branched flows). */
export type { JsonRenderHostOtherCatalogActionName } from './lib/catalog/json-render-catalog-action-names';

/** Versioned catalog snapshot and per-action parameter contracts (validation input). */
export type { ActionCatalogDefinition, CatalogActionParameterContract } from './lib/catalog/action-catalog.types';

/** Repeat/list configuration when present on an element. */
export type { JsonRenderRepeatConfig } from './lib/types/json-render-repeat.types';

/** Structured validation issue (code, message, optional `nodeId`) for host-visible reporting. */
export type { UiSpecificationValidationIssue } from './lib/types/ui-specification-validation-issue';

/** Stable issue code constants for catalog and named-action validation. */
export { UiSpecificationValidationIssueCode } from './lib/types/ui-specification-validation-issue';

export {
  /** Factory for an element builder (protocol element id + type). */
  createElement,
  /** Fluent builder for flat `elements` graphs with reactive `Build()`. */
  JsonRenderElementBuilder,
} from './lib/builders/json-render-element-builder';

export {
  /** Factory for a document-level builder. */
  createUiSpecificationDocumentBuilder,
  /** Lexical scope for `root` / `child` document authoring callbacks. */
  UiSpecificationElementScope,
  /** Composes a versioned canonical specification document with optional `state`; prefer `build()` or `buildSignal()`, with deprecated `Build()` delegating to `buildSignal()`. */
  UiSpecificationDocumentBuilder,
} from './lib/builders/ui-specification-document-builder';

/**
 * Validates a canonical json-render UI specification (string `root` + `elements`).
 * Pass **`options.catalog`** for **UNKNOWN_ACTION** / **ACTION_PARAMS** / **UNKNOWN_CATALOG_KIND** checks.
 */
export {
  validateUiSpecification,
  type ValidateUiSpecificationOptions,
} from './lib/validation/validate-ui-specification';

export {
  isCatalogSubmitFormActionName,
  validateCatalogActionReferences,
  validateCatalogNamedActionWireShape,
  validatePropsCatalogNamedActions,
} from './lib/validation/validate-catalog-actions';

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_SPEC_VERSION = '0.0.1';
