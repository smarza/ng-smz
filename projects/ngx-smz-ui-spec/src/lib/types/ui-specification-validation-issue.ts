/**
 * Structured validation issue emitted when a UI specification fails structural or semantic checks
 * (aligned with host-observable channel contracts).
 */
export interface UiSpecificationValidationIssue {
  readonly code: string;
  readonly message: string;
  readonly nodeId?: string;
}

/**
 * Stable machine-readable codes for catalog and named-action validation (**FR-002**).
 * Other validators may use additional string codes (e.g. `INVALID_SPEC_SHAPE`).
 */
export const UiSpecificationValidationIssueCode = {
  UNKNOWN_ACTION: 'UNKNOWN_ACTION',
  ACTION_PARAMS: 'ACTION_PARAMS',
  UNKNOWN_CATALOG_KIND: 'UNKNOWN_CATALOG_KIND',
  INVALID_ACTION_WIRE_SHAPE: 'INVALID_ACTION_WIRE_SHAPE',
  /** `props.action` is only defined for json-render protocol `Button` and `Link` elements. */
  UNSUPPORTED_ACTION_ON_ELEMENT: 'UNSUPPORTED_ACTION_ON_ELEMENT',
} as const;

export type UiSpecificationValidationIssueCatalogCode =
  (typeof UiSpecificationValidationIssueCode)[keyof typeof UiSpecificationValidationIssueCode];
