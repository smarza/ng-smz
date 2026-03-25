/*
 * Public API surface of @ngx-smz/ui-render
 */

export type { UiSpecificationValidationIssue } from '@ngx-smz/ui-spec';

export type {
  UiRenderHostOutcome,
  UiRenderHostValidationIssue,
} from './lib/host-channel/ui-render-host-outcome.types';

export { uiRenderHostOutcomeFromValidationIssues } from './lib/host-channel/ui-render-host-outcome.types';

export type { UiRenderSpecificationInput } from './lib/specification-input/ui-render-specification-input';

export { normalizeUiRenderSpecificationInput } from './lib/specification-input/ui-render-specification-input';

export { resolveUiRenderSpecificationHostOutcome } from './lib/specification-input/resolve-ui-render-specification-host-outcome';

export { collectUnsupportedCatalogKindIssues } from './lib/catalog/collect-unsupported-kind-issues';

export { convertValidatedUiSpecificationToSmzJsonRenderSpec } from './lib/catalog/convert-validated-ui-specification-to-smz-spec';

export { isSupportedUiRenderKind } from './lib/catalog/supported-ui-render-kinds';

export type {
  UiRenderStateBindingDescriptor,
  UiRenderStateBindingPatchEvent,
} from './lib/integration/ui-render-state-binding.types';

export { wireUiRenderStateBindingSubscriptions } from './lib/integration/wire-ui-render-state-binding-subscriptions';

export { UiDeclarativeRendererComponent } from './lib/renderer/ui-declarative-renderer.component';

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_RENDER_VERSION = '0.0.1';
