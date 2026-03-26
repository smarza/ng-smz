import { validateUiSpecification } from '@ngx-smz/ui-spec';

import { collectUnsupportedCatalogKindIssues } from '../catalog/collect-unsupported-kind-issues';
import type { UiRenderHostOutcome } from '../host-channel/ui-render-host-outcome.types';
import { uiRenderHostOutcomeFromValidationIssues } from '../host-channel/ui-render-host-outcome.types';
import type { UiRenderSpecificationInput } from './ui-render-specification-input';
import { normalizeUiRenderSpecificationInput } from './ui-render-specification-input';

/**
 * Runs ui-spec validation on normalized input, then catalog support checks, and maps results to a
 * host-observable outcome (**FR-010**, **FR-014**).
 */
export function resolveUiRenderSpecificationHostOutcome(
  input: UiRenderSpecificationInput,
): UiRenderHostOutcome {
  const normalized = normalizeUiRenderSpecificationInput(input);
  const issues = validateUiSpecification(normalized);

  if (issues.length > 0) {
    return uiRenderHostOutcomeFromValidationIssues(issues);
  }

  const catalogIssues = collectUnsupportedCatalogKindIssues(normalized);

  if (catalogIssues.length > 0) {
    return {
      status: 'render_unsupported',
      issues: catalogIssues,
    };
  }

  return { status: 'specification_valid' };
}
