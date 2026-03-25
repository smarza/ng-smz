/*
 * Public API surface of @ngx-smz/ui-spec
 */

export type { JsonRenderNestedSpecificationDocument } from './lib/types/json-render-document.types';

export type { JsonRenderNestedElementNode } from './lib/types/json-render-nested-element.types';

export type { JsonRenderRepeatConfig } from './lib/types/json-render-repeat.types';

export type { UiSpecificationValidationIssue } from './lib/types/ui-specification-validation-issue';

export {
  createJsonRenderNestedElement,
  JsonRenderNestedElementBuilder,
} from './lib/builders/json-render-nested-element-builder';

export {
  createUiSpecificationDocumentBuilder,
  UiSpecificationDocumentBuilder,
} from './lib/builders/ui-specification-document-builder';

export { validateUiSpecification } from './lib/validation/validate-ui-specification';

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_SPEC_VERSION = '0.0.1';
