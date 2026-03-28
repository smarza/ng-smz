/*
 * Public API surface of @ngx-smz/ui-spec
 */

/** Canonical json-render document: string `root`, flat `elements` map, optional `state`. */
export type { JsonRenderSpecificationDocument } from './lib/types/json-render-document.types';

/** One entry in the `elements` map; `children` are child element ids. */
export type { JsonRenderElementNode } from './lib/types/json-render-element.types';

/** Repeat/list configuration when present on an element. */
export type { JsonRenderRepeatConfig } from './lib/types/json-render-repeat.types';

/** Structured validation issue (code, message, optional `nodeId`) for host-visible reporting. */
export type { UiSpecificationValidationIssue } from './lib/types/ui-specification-validation-issue';

export {
  /** Factory for an element builder (protocol element id + type). */
  createElement,
  /** Fluent builder for flat `elements` graphs with reactive `Build()`. */
  JsonRenderElementBuilder,
} from './lib/builders/json-render-element-builder';

export {
  /** Factory for a document-level builder. */
  createUiSpecificationDocumentBuilder,
  /** Composes a versioned canonical specification document with optional `state`; `Build()` returns a reactive signal. */
  UiSpecificationDocumentBuilder,
} from './lib/builders/ui-specification-document-builder';

/** Validates a canonical json-render UI specification (string `root` + `elements`) per **FR-013**. */
export { validateUiSpecification } from './lib/validation/validate-ui-specification';

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_SPEC_VERSION = '0.0.1';
