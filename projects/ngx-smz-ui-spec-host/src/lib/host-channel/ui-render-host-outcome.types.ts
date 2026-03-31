import type { UiSpecificationValidationIssue } from '@ngx-smz/ui-spec';

/**
 * Alias for structured issues surfaced on the host channel (same payload shape as ui-spec validation).
 */
export type UiRenderHostValidationIssue = UiSpecificationValidationIssue;

/**
 * Stable issue `code` when a `beforeCatalogAction` subscriber throws (**research.md** R6).
 */
export const UiRenderHostPreExecutionIssueCode = {
  SUBSCRIBER_ERROR: 'PRE_EXECUTION_SUBSCRIBER_ERROR',
} as const;

/**
 * Host-observable outcomes for validation and renderer support per `renderer-host-channel` contract
 * (**FR-010**, **FR-014**): invalid or unsupported specifications must not imply silent success.
 */
export type UiRenderHostOutcome =
  | { readonly status: 'specification_valid' }
  | {
      readonly status: 'specification_invalid';
      readonly issues: readonly UiSpecificationValidationIssue[];
    }
  | {
      readonly status: 'render_unsupported';
      readonly issues: readonly UiRenderHostValidationIssue[];
    };

/**
 * Maps raw validation issues to a host outcome: empty means the specification is structurally valid
 * for the current ui-spec rules (renderer support may still be partial per coverage matrix).
 */
export function uiRenderHostOutcomeFromValidationIssues(
  issues: readonly UiSpecificationValidationIssue[],
): UiRenderHostOutcome {
  if (issues.length === 0) {
    return { status: 'specification_valid' };
  }

  return {
    status: 'specification_invalid',
    issues,
  };
}
