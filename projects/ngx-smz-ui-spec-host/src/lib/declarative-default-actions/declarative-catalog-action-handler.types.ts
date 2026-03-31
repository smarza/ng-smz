import type { ChangeDetectorRef } from '@angular/core';
import type { JsonRenderCatalogActionName } from '@ngx-smz/ui-spec';
import type { CollectedFormModels, JsonRenderTreeSpec, SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';

import type { UiRenderStateBindingPatchEvent } from '../integration/ui-render-state-binding.types';

/**
 * Resolved activation passed to default catalog handlers (button or **Link** `navigate`; **P1**).
 */
export interface DeclarativeCatalogActionActivation {
  readonly actionName: JsonRenderCatalogActionName;
  readonly params: Readonly<Record<string, unknown>>;
  readonly sourceNodeId: string;
  readonly forms: CollectedFormModels;
}

/**
 * Sinks and host services available to a default handler so logic stays out of the shell component.
 */
export interface DeclarativeCatalogActionHandlerContext {
  readonly activation: DeclarativeCatalogActionActivation;
  readonly emitAction: (event: SmzRendererActionEvent) => void;
  readonly emitStateBindingChange: (event: UiRenderStateBindingPatchEvent) => void;
  readonly changeDetectorRef: ChangeDetectorRef;
  readonly readSpecificationState: () => unknown;
  readonly readJsonRenderTreeSpec: () => JsonRenderTreeSpec | undefined;
}

/**
 * Default implementation for one catalog action (or one documented alias group).
 */
export type DeclarativeCatalogActionHandler = (context: DeclarativeCatalogActionHandlerContext) => void;
