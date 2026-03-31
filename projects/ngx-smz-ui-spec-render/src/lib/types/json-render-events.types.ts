/**
 * Host-facing events and validation issues for @ngx-smz/ui-spec-render.
 */

import type { JsonRenderHostOtherCatalogActionName } from '@ngx-smz/ui-spec';

/**
 * Catalog action names surfaced as **`SmzOtherNamedCatalogRendererActionEvent`** (Button path, after **`submit_form`** /
 * **`submitForm`**, **`validateForm`**, **`navigate`** branches). Source of truth: **`JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES`** in **`@ngx-smz/ui-spec`**.
 */
export type SmzOtherCatalogRendererActionName = JsonRenderHostOtherCatalogActionName;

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

/**
 * Live form snapshot attached to catalog actions that operate on a **`FormGroup`** (e.g. **`submit_form`**).
 */
export interface SmzFormActionContext {
  formId: string;
  value: Record<string, unknown>;
  valid: boolean;
  dirty: boolean;
  touched: boolean;
  /** Empty when {@link valid} is true; otherwise one entry per invalid control with errors. */
  validationErrors: SmzFormControlValidationIssue[];
}

/**
 * Host **`action`** payload for catalog **`submit_form`** (canonical **`actionName`**; document may use **`submitForm`** alias).
 */
export interface SmzSubmitFormRendererActionEvent {
  readonly actionName: 'submit_form';
  /** Echoes validated document params (includes **`formId`**). */
  readonly params: Readonly<Record<string, unknown>>;
  readonly formContext: SmzFormActionContext;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/**
 * Host **`action`** payload for catalog **`navigate`** (**`to`** / **`url`** resolved to **`destination`**).
 */
export interface SmzNavigateRendererActionEvent {
  readonly actionName: 'navigate';
  readonly params: Readonly<Record<string, unknown>>;
  /** Resolved app-relative path from **`params.to`** or **`params.url`**. */
  readonly destination: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/**
 * Any other catalog-registered action surfaced by the renderer without a dedicated branch.
 */
export interface SmzOtherNamedCatalogRendererActionEvent {
  readonly actionName: SmzOtherCatalogRendererActionName;
  readonly params: Readonly<Record<string, unknown>>;
  readonly formContext?: SmzFormActionContext;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/**
 * Unified host event: **catalog `actionName` + `params`**, optional **form context** and **metadata** (**FR-004**).
 */
export type SmzRendererActionEvent =
  | SmzSubmitFormRendererActionEvent
  | SmzNavigateRendererActionEvent
  | SmzOtherNamedCatalogRendererActionEvent;
