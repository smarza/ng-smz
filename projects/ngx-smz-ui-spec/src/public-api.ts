/*
 * Public API surface of @ngx-smz/ui-spec
 */

/** Nested json-render document: `version`, `root` element tree, optional `state`. */
export type { JsonRenderNestedSpecificationDocument } from './lib/types/json-render-document.types';

/** Single node in the nested element tree (id, type, props, children, protocol fields). */
export type { JsonRenderNestedElementNode } from './lib/types/json-render-nested-element.types';

/** Repeat/list configuration when present on a nested element. */
export type { JsonRenderRepeatConfig } from './lib/types/json-render-repeat.types';

/** Structured validation issue (code, message, optional `nodeId`) for host-visible reporting. */
export type { UiSpecificationValidationIssue } from './lib/types/ui-specification-validation-issue';

export {
  /** Factory for a nested element builder. */
  createJsonRenderNestedElement,
  /** Fluent builder for nested `JsonRenderNestedElementNode` values with reactive `Build()`. */
  JsonRenderNestedElementBuilder,
} from './lib/builders/json-render-nested-element-builder';

export {
  /** Factory for a document-level builder. */
  createUiSpecificationDocumentBuilder,
  /** Composes a versioned nested specification document with optional `state`; `Build()` returns a reactive signal. */
  UiSpecificationDocumentBuilder,
} from './lib/builders/ui-specification-document-builder';

/** Validates a json-render-shaped UI specification (nested or flat `root` + `elements`) per **FR-013**. */
export { validateUiSpecification } from './lib/validation/validate-ui-specification';

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_SPEC_VERSION = '0.0.1';
