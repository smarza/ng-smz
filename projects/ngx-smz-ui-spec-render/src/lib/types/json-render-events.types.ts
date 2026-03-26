/**
 * Host-facing events and validation issues for @ngx-smz/ui-spec-render.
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

/**
 * Field-level validation snapshot for a submitted form (Angular `ValidationErrors` per control path).
 */
export interface SmzFormControlValidationIssue {
  /** Dot-separated path from the form root (e.g. `email`, `address.street`). */
  controlPath: string;
  /** Same shape as Angular `AbstractControl.errors` for that control. */
  errors: Record<string, unknown>;
  /** Human-readable messages derived from Angular validator keys. */
  messages: string[];
}

export interface SmzSubmitActionEvent {
  type: 'submit';
  formId: string;
  value: Record<string, unknown>;
  valid: boolean;
  dirty: boolean;
  touched: boolean;
  /** Empty when {@link valid} is true; otherwise one entry per invalid control with errors. */
  validationErrors: SmzFormControlValidationIssue[];
}

export interface SmzNavigateActionEvent {
  type: 'navigate';
  to: string;
}

export type SmzRendererActionEvent = SmzSubmitActionEvent | SmzNavigateActionEvent;
