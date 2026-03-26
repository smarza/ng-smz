/*
 * Public API surface of @ngx-smz/ui-spec-render
 */

export type {
  SmzActionDefinition,
  SmzJsonRenderSpec,
  SmzNavigateActionDefinition,
  SmzNode,
  SmzNodeType,
  SmzSubmitActionDefinition,
  SmzValidatorsConfig,
} from './lib/types/json-render-spec.types';

export { isSmzNodeType, SMZ_KNOWN_NODE_TYPES } from './lib/types/json-render-spec.types';

export type {
  SmzFormControlValidationIssue,
  SmzNavigateActionEvent,
  SmzRendererActionEvent,
  SmzSpecificationValidationIssue,
  SmzSubmitActionEvent,
} from './lib/types/json-render-events.types';

export { validateNavigateTarget } from './lib/validation/navigate-target';
export { validateSpec } from './lib/validation/validate-spec';

export {
  isNativeSmzJsonRenderSpec,
  normalizeSmzJsonRenderSpecInput,
} from './lib/import/json-render-dev-to-smz';

/**
 * Root component: binds a declarative {@link SmzJsonRenderSpec}, emits `action` (submit/navigate), and
 * `specificationInvalid` when validation fails.
 */
export { SmzJsonRendererComponent } from './lib/json-renderer/smz-json-renderer.component';

export type { SmzRenderContext, SmzRenderContextFactoryOptions } from './lib/render-context/smz-render-context';
export { createSmzRenderContext } from './lib/render-context/smz-render-context';

export { SmzNodeRegistry, smzNodeRegistry } from './lib/registry/node-registry';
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
