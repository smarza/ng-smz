/*
 * Public API surface of @ngx-smz/ui-spec-render
 */

export type {
  JsonRenderCatalogNamedActionWire,
  JsonRenderProtocolElementKind,
  JsonRenderTreeNode,
  JsonRenderTreeSpec,
  SmzValidatorsConfig,
} from './lib/types/json-render-spec.types';

export {
  JSON_RENDER_PROTOCOL_ELEMENT_KINDS,
  isJsonRenderProtocolElementKind,
} from './lib/catalog/json-render-protocol-element-kinds';

export type {
  SmzFormActionContext,
  SmzFormControlValidationIssue,
  SmzNavigateRendererActionEvent,
  SmzOtherNamedCatalogRendererActionEvent,
  SmzRendererActionEvent,
  SmzSpecificationValidationIssue,
  SmzSubmitFormRendererActionEvent,
} from './lib/types/json-render-events.types';

export { resolveNavigateDestinationFromParams, validateNavigateTarget } from './lib/validation/navigate-target';
export { validateSpec } from './lib/validation/validate-spec';

export {
  migrateLegacySmzFlatSpecification,
  normalizeJsonRenderTreeInput,
} from './lib/import/normalize-json-render-tree-input';

export type { SmzRenderContext, SmzRenderContextFactoryOptions } from './lib/render-context/smz-render-context';
export { createSmzRenderContext } from './lib/render-context/smz-render-context';

export { getRendererCatalogCategoryForKind, SmzNodeRegistry, smzNodeRegistry } from './lib/registry/node-registry';
export type { SmzNodeRenderCategory } from './lib/registry/node-registry';

export { collectFormValidationIssues } from './lib/forms/collect-form-validation-issues';
export {
  buildSmzFormFromFormSubtree,
  createAngularValidatorsFromDeclarative,
  createFormGroupFromFormSubtree,
} from './lib/forms/form-factory';

export { SmzJsonNodeHostComponent } from './lib/nodes/smz-json-node-host.component';

export { collectFormModelsFromSpecRoot } from './lib/spec/collect-form-models';
export type { CollectedFormModels } from './lib/spec/collect-form-models';

export { applySubmitAttemptValidationFeedback } from './lib/nodes/fields/submit-validation-feedback';
