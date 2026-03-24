/*
 * Public API surface of @ngx-smz/json-render
 */

export type {
  SmzActionDefinition,
  SmzJsonRenderSpec,
  SmzNavigateActionDefinition,
  SmzNode,
  SmzNodeType,
  SmzSubmitActionDefinition,
} from './lib/types/json-render-spec.types';

export { isSmzNodeType, SMZ_KNOWN_NODE_TYPES } from './lib/types/json-render-spec.types';

export type {
  SmzNavigateActionEvent,
  SmzRendererActionEvent,
  SmzSpecificationValidationIssue,
  SmzSubmitActionEvent,
} from './lib/types/json-render-events.types';

export { validateNavigateTarget } from './lib/validation/navigate-target';
export { validateSpec } from './lib/validation/validate-spec';
