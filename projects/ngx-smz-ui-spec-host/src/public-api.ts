/*
 * Public API surface of @ngx-smz/ui-spec-host
 */

/** Re-exported validation issue shape from `@ngx-smz/ui-spec` for host channels. */
export type { UiSpecificationValidationIssue } from '@ngx-smz/ui-spec';

/** Union of host outcomes: validation errors, catalog unsupported kinds, or success. */
export type {
  UiRenderHostOutcome,
  UiRenderHostValidationIssue,
} from './lib/host-channel/ui-render-host-outcome.types';

/** Maps UI-spec validation issues to `UiRenderHostOutcome` validation payloads. */
export { uiRenderHostOutcomeFromValidationIssues } from './lib/host-channel/ui-render-host-outcome.types';

/** Canonical input for the renderer: JSON document or builder output (normalized at the boundary). */
export type { UiRenderSpecificationInput } from './lib/specification-input/ui-render-specification-input';

/** Normalizes arbitrary input to a consistent specification shape for validation and rendering. */
export { normalizeUiRenderSpecificationInput } from './lib/specification-input/ui-render-specification-input';

/** Resolves validation vs render-ready outcome for host display (**FR-010**). */
export { resolveUiRenderSpecificationHostOutcome } from './lib/specification-input/resolve-ui-render-specification-host-outcome';

/**
 * Collects issues for element `type` strings that are not supported for UI render in this release.
 * Only **json-render protocol** kinds (see `@ngx-smz/ui-spec`) are considered; legacy `smz.*`
 * wire types are not accepted.
 */
export { collectUnsupportedCatalogKindIssues } from './lib/catalog/collect-unsupported-kind-issues';

/** Normalizes a validated canonical protocol document to the nested render tree used by the renderer. */
export { normalizeValidatedUiSpecificationToJsonRenderTree } from './lib/catalog/normalize-validated-ui-specification-to-json-render-tree';

/**
 * Returns whether an element `type` string is a supported **json-render protocol** kind for this release.
 * Legacy `smz.*` types are not supported—migrate documents to protocol `type` values.
 */
export { isSupportedUiRenderKind } from './lib/catalog/supported-ui-render-kinds';

export type {
  /** Descriptor for a two-way state binding on a control. */
  UiRenderStateBindingDescriptor,
  /** Event emitted when a bound control changes (host state patch). */
  UiRenderStateBindingPatchEvent,
} from './lib/integration/ui-render-state-binding.types';

/** Subscribes to reactive form streams and emits state-binding patches (optional host helper). */
export {
  wireUiRenderStateBindingSubscriptions,
  type WireUiRenderStateBindingOptions,
} from './lib/integration/wire-ui-render-state-binding-subscriptions';

/** Pre-execution payload and metadata for catalog actions (synchronous contract; see renderer JSDoc). */
export type {
  SmzBeforeCatalogActionEvent,
  SmzBeforeCatalogActionMetadata,
} from '@ngx-smz/ui-spec-render';

/** Default catalog handler contracts (registry implementations live under `declarative-default-actions/`). */
export type {
  DeclarativeCatalogActionActivation,
  DeclarativeCatalogActionHandler,
  DeclarativeCatalogActionHandlerContext,
} from './lib/declarative-default-actions/declarative-catalog-action-handler.types';

/** Declarative renderer: validates input, maps to SMZ components, emits host outcomes and actions. */
export { UiDeclarativeRendererComponent } from './lib/renderer/ui-declarative-renderer.component';

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_RENDER_VERSION = '0.0.1';
