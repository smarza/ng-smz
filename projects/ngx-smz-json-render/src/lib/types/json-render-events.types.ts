/**
 * Host-facing events and validation issues for @ngx-smz/json-render.
 */

/**
 * Emitted when the specification fails structural or semantic validation (FR-011).
 * Empty array from the component means the current spec is valid (see component docs).
 */
export interface SmzSpecificationValidationIssue {
  code: string;
  message: string;
  nodeId?: string;
}

export interface SmzSubmitActionEvent {
  type: 'submit';
  formId: string;
  value: Record<string, unknown>;
  valid: boolean;
  dirty: boolean;
  touched: boolean;
}

export interface SmzNavigateActionEvent {
  type: 'navigate';
  to: string;
}

export type SmzRendererActionEvent = SmzSubmitActionEvent | SmzNavigateActionEvent;
