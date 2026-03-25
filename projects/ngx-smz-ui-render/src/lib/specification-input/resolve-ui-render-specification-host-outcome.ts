import { validateUiSpecification } from '@ngx-smz/ui-spec';

import type { UiRenderHostOutcome } from '../host-channel/ui-render-host-outcome.types';
import { uiRenderHostOutcomeFromValidationIssues } from '../host-channel/ui-render-host-outcome.types';
import type { UiRenderSpecificationInput } from './ui-render-specification-input';
import { normalizeUiRenderSpecificationInput } from './ui-render-specification-input';

/**
 * Runs ui-spec validation on normalized input and maps results to a host-observable outcome (**FR-010**).
 * Invalid specifications surface as `specification_invalid` with structured issues—never as silent success.
 */
export function resolveUiRenderSpecificationHostOutcome(
  input: UiRenderSpecificationInput,
): UiRenderHostOutcome {
  const normalized = normalizeUiRenderSpecificationInput(input);
  const issues = validateUiSpecification(normalized);

  return uiRenderHostOutcomeFromValidationIssues(issues);
}
