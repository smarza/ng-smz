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

/**
 * Published package version (npm).
 */
export const NGX_SMZ_UI_RENDER_VERSION = '0.0.1';
