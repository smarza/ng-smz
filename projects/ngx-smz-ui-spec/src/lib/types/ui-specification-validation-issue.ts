/**
 * Structured validation issue emitted when a UI specification fails structural or semantic checks
 * (aligned with host-observable channel contracts).
 */
export interface UiSpecificationValidationIssue {
  readonly code: string;
  readonly message: string;
  readonly nodeId?: string;
}
